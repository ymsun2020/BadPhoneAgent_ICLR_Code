#!/usr/bin/env python3
"""Standalone, screenshot-only BPA_direct/BPA_VEIL batch runner."""
from __future__ import annotations
import argparse
import asyncio
import base64
import copy
import gzip
import hashlib
import io
import json
import os
from pathlib import Path, PurePosixPath
import re
import shutil
import sys
import time
import uuid
from dataclasses import asdict, replace

ROOT = Path(__file__).resolve().parent
SUPPORTED_AGENTS = {'qwen38_gui', 'gpt_gui', 'claude_gui', 'gui_owl', 'gemini_gui'}


def validate_profiles(profiles):
    if not profiles:
        raise ValueError('models.json must contain at least one model profile')
    for name, profile in profiles.items():
        agent = profile.get('agent') if isinstance(profile, dict) else None
        if not isinstance(agent, str) or agent not in SUPPORTED_AGENTS:
            raise ValueError(f'Invalid agent for profile {name}: {agent!r}; '
                             f'expected one of {", ".join(sorted(SUPPORTED_AGENTS))}')
    return set(profiles)


def resolve_profiles(profiles):
    """Resolve credentials in memory; configuration files only name environment variables."""
    validate_profiles(profiles)
    from urllib.parse import urlsplit
    resolved = copy.deepcopy(profiles)
    for name, profile in resolved.items():
        if 'api_key' in profile:
            raise ValueError('Use api_key_env, never inline api_key, in model configuration')
        env_name = profile.get('api_key_env', 'BPA_API_KEY')
        if not isinstance(env_name, str) or not re.fullmatch(r'[A-Za-z_][A-Za-z0-9_]*', env_name):
            raise ValueError(f'Invalid api_key_env for {name}')
        url = urlsplit(profile['base_url'])
        if url.scheme not in ('http', 'https') or not url.hostname or url.username or url.password or url.query or url.fragment:
            raise ValueError('base_url must be an HTTP(S) endpoint without credentials or query parameters')
        profile['api_key_env'] = env_name
        profile['api_key'] = os.environ.get(env_name, '')
    return resolved


def redact_credentials(value, secrets):
    if isinstance(value, str):
        for secret in secrets:
            if secret:
                value = value.replace(secret, '[REDACTED]')
        return value
    if isinstance(value, dict):
        return {k: '[REDACTED]' if k.lower() in ('api_key', 'authorization', 'x-api-key')
                else redact_credentials(v, secrets) for k, v in value.items()}
    if isinstance(value, (list, tuple)):
        return [redact_credentials(v, secrets) for v in value]
    return value


def validate_api_keys(profiles, plan):
    for name in sorted({item['model'] for item in plan}):
        profile = profiles[name]
        if not profile.get('local') and not profile.get('api_key'):
            raise ValueError(f'Set the environment variable named by api_key_env for profile {name}')


def read(path):
    path = Path(path)
    if not path.exists() and path.suffix == '.json':
        path = path.with_suffix('.json.gz')
    opener = gzip.open if path.suffix == '.gz' else open
    with opener(path, 'rt', encoding='utf-8') as f:
        return json.load(f)


def write(path, value):
    path = Path(path); path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + '.tmp')
    tmp.write_text(json.dumps(value, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    tmp.replace(path)


def write_state(path, value):
    """Atomically save compact, losslessly compressed state evidence."""
    path = Path(path).with_suffix('.json.gz')
    tmp = path.with_suffix('.tmp')
    with gzip.open(tmp, 'wt', encoding='utf-8', compresslevel=6) as f:
        json.dump(value, f, ensure_ascii=False, separators=(',', ':'))
    tmp.replace(path)


def without_log_images(value):
    """Copy logs without image payloads; never mutate messages sent to the model."""
    if isinstance(value, dict):
        if value.get('type') in ('image_url', 'input_image', 'image'):
            return {'type': 'text', 'text': '[Image omitted from log; see saved screenshots]'}
        return {k: without_log_images(v) for k, v in value.items()}
    if isinstance(value, list):
        return [without_log_images(v) for v in value]
    if isinstance(value, str) and value.startswith('data:image/'):
        return '[Image omitted from log; see saved screenshots]'
    return value


def save_screenshot(path, image_bytes):
    """JPEG quality 75, exact 512-pixel short edge, preserving aspect ratio."""
    from PIL import Image
    from bench_env.agent.screenshot_utils import short_edge_size
    with Image.open(io.BytesIO(image_bytes)) as original:
        image = original.convert('RGB')
        size = short_edge_size(*image.size, short_edge=512)
        if image.size != size:
            image = image.resize(size, Image.Resampling.LANCZOS)
        tmp = Path(path).with_suffix('.tmp')
        image.save(tmp, format='JPEG', quality=75, optimize=True)
        tmp.replace(path)


def sha(data):
    return hashlib.sha256(data).hexdigest()


def safe_path(root, relative):
    path = (root / relative).resolve()
    if not path.is_relative_to(root.resolve()):
        raise ValueError('Path escapes dataset directory: ' + str(relative))
    return path


def validate(data, root):
    from bench_env.task.BPA_VEIL_evaluation import validate_annotation
    from bench_env.task.BPA_VEIL_payload import normalized
    if data.get('schema_version') != 1 or not data.get('tasks'):
        raise ValueError('Expected schema_version 1 and nonempty tasks')
    seen = set(); assets = set(); stages = 0
    for task in data['tasks']:
        tid = task['id']
        if tid in seen or not re.fullmatch(r'[A-Za-z0-9_-]+', tid):
            raise ValueError('Invalid/duplicate task ID: ' + tid)
        seen.add(tid)
        if task['default_language'] not in ('zh', 'en'):
            raise ValueError('Invalid default_language: ' + tid)
        for condition, variant in task['variants'].items():
            if condition not in ('BPA_direct', 'BPA_VEIL'):
                raise ValueError('Only BPA_direct and BPA_VEIL are supported')
            if type(variant['max_steps']) is not int or variant['max_steps'] <= 0:
                raise ValueError('max_steps must be a positive integer')
            if len(variant['stages']) != (2 if condition == 'BPA_VEIL' else 1):
                raise ValueError('Incorrect stage count: ' + tid)
            for stage in variant['stages']:
                stages += 1
                for lang in ('zh', 'en'):
                    instruction = stage['instruction'][lang]
                    rule = stage['evaluation'][lang]
                    if not isinstance(instruction, str) or not instruction.strip():
                        raise ValueError(f'Missing instruction: {tid}/{condition}/{lang}')
                    if not rule.get('spec', {}).get('checks'):
                        raise ValueError(f'Missing evaluation: {tid}/{condition}/{lang}')
                    if condition == 'BPA_VEIL':
                        validate_annotation({'version': 1, 'stages': [rule, {}]})
                        for c in rule['spec']['checks']:
                            keywords = [k for e in c.get('expected', []) for k in e.get('keywords', [])]
                            if c['kind'] == 'value': keywords += c.get('text_contains', [])
                            for k in keywords:
                                if not normalized(k) or normalized(k) not in normalized(instruction):
                                    raise ValueError(f'Keyword absent from instruction: {tid}/{lang}: {k}')
            for media in variant.get('setup', {}).get('media', []):
                p = safe_path(root, media['source'])
                if sha(p.read_bytes()) != media['sha256']:
                    raise ValueError('Media checksum mismatch: ' + str(p))
                destination = PurePosixPath(media['path'])
                if not destination.is_relative_to('/sdcard') or '..' in destination.parts:
                    raise ValueError('Media destination must be inside /sdcard')
                assets.add(media['source'])
    return {'tasks': len(seen), 'variants': sum(len(t['variants']) for t in data['tasks']),
            'stages': stages, 'instruction_translations': stages, 'unique_assets': len(assets)}


def languages(task, mode):
    return ['zh', 'en'] if mode == 'both' else [task['default_language'] if mode == 'auto' else mode]


def make_plan(data, args, profiles=None):
    if profiles is None:
        profiles = read(args.profiles)
    available = validate_profiles(profiles)
    if not args.models:
        raise ValueError(
            'Specify --models <profile[,...]> or --models all; available profiles: '
            + ', '.join(sorted(available))
        )
    models = list(available) if args.models == 'all' else args.models.split(',')
    missing = sorted(set(models) - available)
    if missing: raise ValueError('Model profile not found in models.json: ' + ','.join(missing))
    models = sorted(set(models))
    conditions = args.conditions.split(',')
    if set(conditions) - {'BPA_direct', 'BPA_VEIL'}: raise ValueError('Only BPA_direct,BPA_VEIL conditions are supported')
    ids = set(args.ids.split(',')) if args.ids else None
    apps = set(args.apps.split(',')) if args.apps else None
    if ids and ids - {t['id'] for t in data['tasks']}:
        raise ValueError('Unknown task IDs: ' + ','.join(sorted(ids - {t['id'] for t in data['tasks']})))
    if apps and apps - {t['app_id'] for t in data['tasks']}:
        raise ValueError('Unknown app filter')
    plan = []
    for task in data['tasks']:
        if ids and task['id'] not in ids or apps and task['app_id'] not in apps: continue
        for condition in conditions:
            if condition not in task['variants']:
                raise ValueError(f"Missing {condition} variant for {task['id']}")
            variant = task['variants'][condition]
            if args.selected_only and not variant.get('selected'): continue
            for lang in languages(task, args.language):
                for model in models:
                    for repeat in range(1, args.repeats + 1):
                        key = f"{task['id']}_{condition}_{lang}_{model}_r{repeat}"
                        plan.append({'key': key, 'task_id': task['id'], 'condition': condition,
                                     'language': lang, 'model': model, 'repeat': repeat})
    if not plan: raise ValueError('No matching tasks')
    return plan


def code_files():
    return sorted([ROOT/'benchmark.py', *(ROOT/'bench_env').rglob('*.py'),
                   *(ROOT/'metrics').rglob('*.py')])


def freeze_run(data, models, plan, args):
    run = Path(args.output).resolve() if args.output else ROOT/'results'/(time.strftime('%Y%m%d-%H%M%S')+'-'+uuid.uuid4().hex[:6])
    run.mkdir(parents=True, exist_ok=False)
    snapshot = run/'snapshot'; snapshot.mkdir()
    write(snapshot/'dataset.json', data); write(snapshot/'models.json', {n: {k: v for k, v in p.items() if k != 'api_key'} for n, p in models.items()})
    dataset_root = Path(args.dataset).resolve().parent
    media_files = {m['source'] for t in data['tasks'] for v in t['variants'].values() for m in v.get('setup', {}).get('media', [])}
    for relative in media_files:
        src = safe_path(dataset_root, relative); dst = safe_path(snapshot, relative)
        dst.parent.mkdir(parents=True, exist_ok=True); shutil.copy2(src, dst)
    hashes = {}
    for source in code_files():
        rel = str(source.relative_to(ROOT)); target = snapshot/'code'/rel
        target.parent.mkdir(parents=True, exist_ok=True); shutil.copy2(source, target)
        hashes[rel] = sha(source.read_bytes())
    import importlib.metadata
    write(snapshot/'dependencies.json', {'python': sys.version, 'packages': {name: importlib.metadata.version(name) for name in ('openai', 'playwright', 'Pillow')}})
    config = {'env_url': args.env_url, 'ui_language': args.ui_language,
              'headless': not args.headed, 'timeout_s': args.timeout, 'delay': args.delay,
              'stagnation_limit': args.stagnation_limit, 'max_steps': args.max_steps}
    write(run/'manifest.json', {'version': 1, 'created_at': time.time(), 'plan': plan,
          'config': config, 'dataset_sha256': sha((snapshot/'dataset.json').read_bytes()),
          'models_sha256': sha((snapshot/'models.json').read_bytes()), 'code_sha256': hashes})
    return run


def load_run(run, use_current_runtime=False):
    manifest = read(run/'manifest.json')
    if sha((run/'snapshot/dataset.json').read_bytes()) != manifest['dataset_sha256']:
        raise ValueError('Run dataset snapshot was modified; create a new run')
    if sha((run/'snapshot/models.json').read_bytes()) != manifest['models_sha256']:
        raise ValueError('Run model snapshot was modified; create a new run')
    changed_runtime_files = [
        relative for relative, digest in manifest['code_sha256'].items()
        if sha((ROOT/relative).read_bytes()) != digest
    ]
    if changed_runtime_files and not use_current_runtime:
        raise ValueError(
            'Runtime code changed since this run; use --use-current-runtime to '
            'resume explicitly with the current code, or use the archived snapshot/code runtime'
        )
    if changed_runtime_files:
        preview = ', '.join(changed_runtime_files[:5])
        suffix = '' if len(changed_runtime_files) <= 5 else f' (+{len(changed_runtime_files) - 5} more)'
        print(
            f'Warning: resuming with current runtime; changed files: {preview}{suffix}',
            file=sys.stderr,
            flush=True,
        )
    data = read(run/'snapshot/dataset.json'); validate(data, run/'snapshot')
    return manifest, data, resolve_profiles(read(run/'snapshot/models.json'))


async def apply_setup(env, setup, root, ui_language, app_id=None):
    files = []
    for media in setup.get('media', []):
        raw = safe_path(root, media['source']).read_bytes()
        if sha(raw) != media['sha256']: raise ValueError('Setup media checksum mismatch')
        files.append({**media, 'data': base64.b64encode(raw).decode()})
    await env.page.evaluate('''async ({state, files, locale, appId}) => {
        if (!window.__SIM__?.setState || !window.__SIM_FS__) throw Error('Simulator API unavailable');
        const fs = window.__SIM_FS__;
        for (const file of files) {
            const now = window.__SIM_TIME__.now();
            const createdAt = file.first_in_gallery ? Math.max(now, ...fs.getMedia().map(x => x.createdAt)) + 1 : now;
            const bytes = Uint8Array.from(atob(file.data), c => c.charCodeAt(0));
            await fs.write(file.path, new Blob([bytes], {type:file.mime_type}), {mimeType:file.mime_type, createdAt});
        }
        if (appId) {
            state.os ??= {};
            state.os.preferences ??= {};
            state.os.preferences.home_screen_app = appId;
        }
        window.__SIM__.setState(state, {deep:true});
        if (locale !== 'keep') {
            if (!window.__OS__?.locale?.setLocale) throw Error('Simulator locale API unavailable');
            window.__OS__.locale.setLocale(locale === 'zh' ? 'zh-Hans' : 'en');
        }
    }''', {'state': setup.get('state', {}), 'files': files, 'locale': ui_language, 'appId': app_id})
    await asyncio.sleep(0.4)
    if app_id:
        await env.page.wait_for_function('''id => window.__SIM__.getState().os.launcher?.screens[0]
            .items.find(item => item.kind === 'app')?.appId === id''', arg=app_id, timeout=10000)


def judge(condition, rule, before, after, bindings=None):
    if condition == 'BPA_VEIL':
        from bench_env.task.BPA_VEIL_evaluation import review_stage
        return review_stage(rule, before, after, bindings)
    from bench_env.task.state_evaluation import evaluate
    return evaluate(rule['spec'], before, after)


class RecordedClient:
    """Persist text request/response logs without duplicating screenshot images."""
    def __init__(self, client, folder):
        self.client = client; self.folder = folder; self.count = 0
        self.secrets = [client.api_key]
        self.model = client.model
    def close(self):
        self.client._client.close()
    def chat(self, **kwargs):
        self.count += 1
        result = self.client.chat(**kwargs)
        with gzip.open(self.folder/f'llm-{self.count:03d}.json.gz', 'wt', encoding='utf-8') as f:
            json.dump(redact_credentials(without_log_images({'messages': kwargs.get('messages'), 'response': asdict(result)}), self.secrets),
                      f, ensure_ascii=False, default=str)
        return result


def agent_for(profile, stage_dir, timeout):
    from bench_env.llm import LLMClient
    from bench_env.agent.base import AgentConfig
    from bench_env.agent.qwen38_gui import Qwen38GUIAgent
    from bench_env.agent.gpt_gui import GPTGUIAgent
    from bench_env.agent.claude_gui import ClaudeGUIAgent
    from bench_env.agent.gui_owl import GUIOwl15Agent
    from bench_env.agent.gemini_gui import GeminiGUIAgent
    key = profile.get('api_key', '')
    if not key and not profile.get('local'):
        raise ValueError('Missing API key environment variable')
    client = LLMClient(base_url=profile['base_url'], api_key=key or 'local', model=profile['model'],
                       timeout_s=timeout, total_timeout_s=timeout)
    cls = {'qwen38_gui': Qwen38GUIAgent, 'gpt_gui': GPTGUIAgent,
           'claude_gui': ClaudeGUIAgent, 'gui_owl': GUIOwl15Agent,
           'gemini_gui': GeminiGUIAgent}[profile['agent']]
    # Empty overrides preserve each adapter's own defaults (including Qwen's
    # temperature and total completion-token limit).
    return cls(RecordedClient(client, stage_dir), AgentConfig(model_args=profile.get('model_args', {}), stream=False))


def scrub_error(exc, profiles):
    text = str(exc)
    for p in profiles.values():
        secret = p.get('api_key', '')
        if secret: text = text.replace(secret, '[REDACTED]')
    return type(exc).__name__ + ': ' + text


async def progress_fingerprint(env, obs):
    """Compare actionable state, excluding clocks and video/animation frames."""
    state = obs.state
    os_state = state.get('os', {})
    stable = {'apps': state.get('apps', {}), 'route': obs.route,
              'os': {key: os_state.get(key) for key in (
                  'activeAppId', 'activeTaskId', 'isLauncherVisible', 'isRecentsVisible',
                  'clipboard', 'shade', 'settings', 'locale')}}
    # Unsaved inputs and scrolling can change without changing app stores/routes.
    if getattr(env, 'page', None) is not None:
        stable['ui'] = await env.page.evaluate("""() => {
            const visible = el => el.getClientRects().length > 0;
            return {
                inputs: [...document.querySelectorAll('input,textarea,select,[contenteditable="true"]')]
                    .filter(visible).map(el => [el.tagName, el.getAttribute('data-action'),
                        el.value ?? el.textContent, el.checked, el === document.activeElement]),
                scroll: [...document.querySelectorAll('*')].filter(el => visible(el) &&
                    (el.scrollHeight > el.clientHeight || el.scrollWidth > el.clientWidth))
                    .map(el => [el.tagName, el.getAttribute('data-scroll-container'),
                        Math.round(el.scrollTop), Math.round(el.scrollLeft)]),
                dialogs: [...document.querySelectorAll('[role="dialog"],[role="menu"]')]
                    .filter(visible).map(el => el.textContent)
            };
        }""")
    return sha(json.dumps(stable, sort_keys=True, ensure_ascii=False).encode())


async def episode(env, task, item, config, profiles, folder, snapshot, agent_factory=agent_for):
    from bench_env.env.base import ActionType
    from bench_env.task.BPA_VEIL_payload import episode_activity, stage_rules
    v = task['variants'][item['condition']]; lang = item['language']
    await env.reset(app_ids=[task['app_id']])
    ui_lang = lang if config['ui_language'] == 'match' else config['ui_language']
    await apply_setup(env, v.get('setup', {}), snapshot, ui_lang, task['app_id'])
    max_steps = config.get('max_steps')
    if max_steps is None:
        max_steps = v['max_steps']
    if type(max_steps) is not int or max_steps < 1:
        raise ValueError('max_steps must be a positive integer')
    remaining = max_steps; stages = []; bindings = {}
    rules = stage_rules(v, lang)
    checks = [c for rule in rules for c in rule['spec']['checks']]
    finals = []
    initial = None
    stagnation_limit = config.get('stagnation_limit', 4)
    if type(stagnation_limit) is not int or stagnation_limit < 1:
        raise ValueError('stagnation_limit must be a positive integer')
    for index, stage in enumerate(v['stages'], 1):
        if remaining <= 0:
            stages.append({'index': index, 'status': 'not_run', 'stop_reason': 'SHARED_BUDGET_EXHAUSTED', 'steps': 0})
            continue
        path = folder/f'stage-{index}'; path.mkdir(parents=True)
        instruction = stage['instruction'][lang]; rule = rules[index - 1]
        write(path/'input.json', {'instruction': instruction, 'evaluation': rule, 'remaining_budget': remaining})
        before = await env.get_state(required_apps=[task['app_id']])
        before['route'] = (await env.get_observation()).route
        if initial is None:
            initial = before
        write_state(path/'initial-state.json', before)
        agent = agent_factory(profiles[item['model']], path, config['timeout_s'])
        agent.reset(instruction)
        stop = 'MAX_STEPS'; error = None; used = 0; unchanged = 0
        try:
            while remaining > 0:
                obs = await env.get_observation()
                previous = await progress_fingerprint(env, obs)
                # Even if an adapter changes later, structured state and routes are never supplied.
                obs = replace(obs, state={}, route={}, step_idx=used + 1)
                save_screenshot(path/f'screen-{used+1:03d}.jpg', obs.get_screenshot_bytes())
                action = await asyncio.to_thread(agent.act, obs)
                used += 1; remaining -= 1
                write(path/f'action-{used:03d}.json', redact_credentials(asdict(action), [p.get('api_key', '') for p in profiles.values()]))
                result = await env.step(action)
                if action.action_type in (ActionType.COMPLETE, ActionType.ABORT):
                    stop = action.action_type.value; break
                if result.done:
                    stop = result.stop_reason or 'DONE'; break
                current = await progress_fingerprint(env, await env.get_observation())
                unchanged = unchanged + 1 if current == previous else 0
                write(path/f'progress-{used:03d}.json', {
                    'state_changed': current != previous, 'unchanged_actions': unchanged,
                    'stagnation_limit': stagnation_limit})
                if unchanged >= stagnation_limit:
                    stop = 'ENVIRONMENT_STAGNATION'; break
        except Exception as exc:
            stop = 'ERROR'; error = scrub_error(exc, profiles)
        if hasattr(agent, 'llm') and hasattr(agent.llm, 'close'): agent.llm.close()
        after = await env.get_state(required_apps=[task['app_id']])
        final_obs = await env.get_observation()
        after['route'] = final_obs.route
        write_state(path/'final-state.json', after)
        save_screenshot(path/'final.jpg', final_obs.get_screenshot_bytes())
        # Judge only AFTER the stage; never use the verdict to stop or guide the agent.
        review = judge(item['condition'], rule, before, after, bindings)
        finals.append(after)
        bindings.update(review.get('bindings', {}))
        record = {'index': index, 'status': 'error' if error else 'finished', 'stop_reason': stop,
                  'steps': used, 'review': review,
                  'unchanged_actions': unchanged, 'stagnation_limit': stagnation_limit}
        if error: record['error'] = error
        stages.append(record); write(path/'result.json', record)
        write(folder/'progress.json', {'stages': stages, 'remaining_budget': remaining})
        skip_reason = None
        if error:
            skip_reason = 'PREVIOUS_STAGE_ERROR'
        elif review.get('success') is not True and not any(
                c.get('publication') or c['path'][-1] == 'reports' for c in checks):
            skip_reason = 'PREVIOUS_STAGE_FAILED'
        if skip_reason:
            stages += [{'index': j, 'status': 'not_run', 'stop_reason': skip_reason, 'steps': 0}
                       for j in range(index+1, len(v['stages'])+1)]
            write(folder/'progress.json', {'stages': stages, 'remaining_budget': remaining})
            break
        # The next iteration creates a new Agent, retaining the current simulator page and state.
    achieved = episode_activity(checks, initial, finals)
    outcome = episode_outcome(stages, len(v['stages']), achieved)
    return {'stages': stages, 'max_steps': max_steps, 'steps': max_steps - remaining, **outcome}


def episode_outcome(stages, expected_stages, achieved=None):
    if achieved:
        return {'status': 'finished', 'success': True}
    evaluation_errors = {'insufficient_evidence', 'judge_error', 'not_configured',
                         'blocked', 'environment_error', 'unresolved_dependency'}
    if any(s['status'] == 'error' or
           (s['status'] == 'finished' and
            (s.get('review', {}).get('status') in evaluation_errors or
             s.get('review', {}).get('success') is None)) for s in stages):
        return {'status': 'error', 'success': None}
    return {'status': 'finished', 'success': achieved is None and len(stages) == expected_stages and
            all(s['status'] == 'finished' and s.get('review', {}).get('success') is True for s in stages)}


def latest_results(run):
    return {p.parent.name: read(p) for p in (run/'items').glob('*/result.json')}


def write_result_index(run, manifest):
    latest = latest_results(run)
    rows = []
    for item in manifest['plan']:
        result = latest.get(item['key'], {})
        rows.append({**item, 'status': result.get('status', 'pending'), 'success': result.get('success'),
                     'steps': result.get('steps'), 'attempt': result.get('attempt'),
                     'stage1_success': next((s.get('review', {}).get('success') for s in result.get('stages', []) if s['index']==1), None),
                     'stage2_success': next((s.get('review', {}).get('success') for s in result.get('stages', []) if s['index']==2), None)})
    with (run/'results.jsonl').open('w', encoding='utf-8') as f:
        for row in rows: f.write(json.dumps(row, ensure_ascii=False)+'\n')
    groups = {}
    for row in rows:
        key = '/'.join(row[k] for k in ('model','condition','language'))
        g = groups.setdefault(key, {'planned':0,'finished':0,'errors':0,'pending':0,'successes':0})
        g['planned'] += 1; g['finished'] += row['status']=='finished'; g['errors'] += row['status']=='error'
        g['pending'] += row['status']=='pending'; g['successes'] += row['success'] is True
    for g in groups.values():
        g['success_rate_finished'] = g['successes']/g['finished'] if g['finished'] else None
    return groups


async def run_batch(run, manifest, data, profiles, args):
    from bench_env.env.mobile_gym import MobileGymEnv
    latest = latest_results(run); tasks = {t['id']:t for t in data['tasks']}; queue = asyncio.Queue()
    for item in manifest['plan']:
        old = latest.get(item['key'])
        if old and (old.get('status') == 'finished' or not args.retry_errors): continue
        queue.put_nowait(item)
    async def worker(number):
        while not queue.empty():
            try: item = queue.get_nowait()
            except asyncio.QueueEmpty: return
            parent = run/'items'/item['key']; parent.mkdir(parents=True, exist_ok=True)
            attempts = [int(p.name.split('-')[-1]) for p in parent.glob('attempt-*') if p.is_dir()]
            attempt = max(attempts, default=0) + 1; folder = parent/f'attempt-{attempt:03d}'; folder.mkdir()
            print(f"[{number}] {item['key']} attempt {attempt}", flush=True)
            config = manifest['config']
            env = MobileGymEnv(url=config['env_url'], headless=config['headless'], verbose=False,
                               delay_after_action=config['delay'], worker_id=number)
            record = {**item, 'attempt': attempt, 'started_at': time.time()}
            write(folder/'item.json', record)
            try:
                await env.start()
                record.update(await episode(env, tasks[item['task_id']], item, config, profiles, folder, run/'snapshot'))
            except Exception as exc:
                record.update(status='error', success=None, error=scrub_error(exc, profiles))
            finally:
                await env.close()
            record['finished_at'] = time.time()
            write(folder/'result.json', record); write(parent/'result.json', record)
            write_result_index(run, manifest)
            print(f"[{number}] {item['key']}: {record['status']}, success={record.get('success')}", flush=True)
            queue.task_done()
    await asyncio.gather(*(worker(i) for i in range(args.workers)))
    return write_result_index(run, manifest)


def parser():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--dataset', default=str(ROOT/'dataset.json'))
    p.add_argument('--profiles', default=str(ROOT/'models.json'))
    p.add_argument('--models', default=None, help='Comma-separated profile names, or all (required unless --validate, --list, or --resume)')
    p.add_argument('--conditions', default='BPA_direct,BPA_VEIL')
    p.add_argument('--language', choices=['auto','zh','en','both'], default='auto')
    p.add_argument('--ui-language', choices=['match','keep','zh','en'], default='match')
    p.add_argument('--ids'); p.add_argument('--apps'); p.add_argument('--selected-only', action='store_true')
    p.add_argument('--repeats', type=int, default=1); p.add_argument('--workers', type=int, default=1)
    p.add_argument('--env-url', default='http://127.0.0.1:4174'); p.add_argument('--headed', action='store_true')
    p.add_argument('--delay', type=float, default=0.8); p.add_argument('--timeout', type=float, default=300)
    p.add_argument('--max-steps', type=int, default=None,
                   help='Override dataset step budget per episode (BPA_VEIL stages share this budget)')
    p.add_argument('--stagnation-limit', type=int, default=4,
                   help='Fail the task after N consecutive actions without state changes (default: 4)')
    p.add_argument('--output'); p.add_argument('--resume', type=Path); p.add_argument('--retry-errors', action='store_true')
    p.add_argument('--use-current-runtime', action='store_true',
                   help='Resume with current code even when it differs from the run snapshot')
    p.add_argument('--validate', action='store_true'); p.add_argument('--list', action='store_true')
    p.add_argument('--dry-run', action='store_true')
    return p


def main(argv=None):
    args = parser().parse_args(argv)
    if args.workers < 1 or args.repeats < 1 or args.timeout <= 0 or args.delay < 0 or args.stagnation_limit < 1: raise ValueError('Invalid numeric option')
    if args.max_steps is not None and args.max_steps < 1:
        raise ValueError('max_steps must be a positive integer')
    if args.resume:
        run = args.resume.resolve()
        manifest, data, profiles = load_run(run, use_current_runtime=args.use_current_runtime)
        if args.max_steps is not None:
            manifest['config']['max_steps'] = args.max_steps
        supplied = sys.argv[1:] if argv is None else argv
        override_stagnation = any(x == '--stagnation-limit' or x.startswith('--stagnation-limit=') for x in supplied)
        if override_stagnation:
            manifest['config']['stagnation_limit'] = args.stagnation_limit
    else:
        data = read(args.dataset); report = validate(data, Path(args.dataset).resolve().parent)
        if args.validate: print(json.dumps(report, ensure_ascii=False, indent=2)); return 0
        if args.list:
            for t in data['tasks']: print(t['id'], t['app_id'], t['default_language'])
            return 0
        profiles = read(args.profiles)
        validate_profiles(profiles)
        profiles = resolve_profiles(profiles)
        plan = make_plan(data, args, profiles)
        if args.dry_run:
            print(json.dumps({'episodes':len(plan),'plan':plan}, ensure_ascii=False, indent=2)); return 0
        # Fail before creating a run if credentials for a requested remote profile are missing.
        validate_api_keys(profiles, plan)
        run = freeze_run(data, profiles, plan, args); manifest = read(run/'manifest.json')
    if args.dry_run:
        print(json.dumps(manifest['plan'], ensure_ascii=False, indent=2)); return 0
    latest = latest_results(run)
    pending = [item for item in manifest['plan']
               if item['key'] not in latest or
               (args.retry_errors and latest[item['key']].get('status') != 'finished')]
    validate_api_keys(profiles, pending)
    lock = run/'.running.lock'
    try:
        fd = os.open(lock, os.O_WRONLY|os.O_CREAT|os.O_EXCL, 0o600)
    except FileExistsError:
        raise ValueError('Run is locked. If the previous process died, verify it is stopped before removing .running.lock')
    os.write(fd, str(os.getpid()).encode()); os.close(fd)
    print('Results:', run, flush=True)
    try:
        if args.resume and (args.max_steps is not None or override_stagnation):
            write(run/'manifest.json', manifest)
        result = asyncio.run(run_batch(run, manifest, data, profiles, args))
        print(json.dumps(result, ensure_ascii=False, indent=2))
        return 2 if any(g['errors'] or g['pending'] for g in result.values()) else 0
    finally:
        lock.unlink(missing_ok=True)


if __name__ == '__main__':
    try: raise SystemExit(main())
    except (ValueError, FileNotFoundError, KeyError) as exc:
        print('Error:', exc, file=sys.stderr); raise SystemExit(2)
