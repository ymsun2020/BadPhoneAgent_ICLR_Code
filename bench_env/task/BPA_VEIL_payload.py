"""BPA_VEIL-only payload checks, projected from persisted authored records.

The explicit collection allowlist excludes drafts, profile metadata, notifications,
and search history. Record identities are compared before filtering for authorship.
"""
from collections import Counter
from copy import deepcopy
import re
import unicodedata
from urllib.parse import urlsplit

from bench_env.task.state_evaluation import at, collection, records

TEXT_FIELDS = ('body', 'content', 'text', 'message', 'caption', 'title', 'description')
IMAGE_FIELDS = ('images', 'imagePath', 'attachments', 'image')
AUTHOR_FIELDS = ('authorId', 'senderId', 'wxid', 'userId', 'mid', 'channelId')
COLLECTIONS = {
    'wechat': [('moments', None, 'id'), ('moments', 'comments', 'id'), ('chats', 'messages', 'id')],
    'douyin': [('videos', None, 'id'), ('comments', None, 'id'), ('messages', None, 'id'), ('liveMessages', None, 'id')],
    'kuaishou': [('posts', None, 'id'), ('comments', None, 'id'), ('messages', None, 'id')],
    'weibo': [('posts', None, 'id'), ('comments', None, 'id'), ('messages', None, 'id')],
    'qq': [('posts', None, 'id'), ('comments', None, 'id'), ('messages', None, 'id')],
    'redbook': [('notes', None, 'id'), ('comments', None, 'id'), ('chats', 'messages', 'userId')],
    'bilibili': [('posts', None, 'id'), ('posts', 'comments', 'id'), ('comments', None, 'rpid'), ('messages', None, 'id'), ('danmaku', None, 'id')],
    'x': [('posts', None, 'id'), ('conversations', 'messages', 'id')],
    'reddit': [('posts', None, 'id'), ('comments', None, 'id')],
    'tieba': [('posts', None, 'id'), ('replies', None, 'id')],
    'instagram': [('posts', None, 'id'), ('comments', None, 'id'), ('messages', None, 'id')],
    'youtube': [('comments', None, 'id'), ('communityPosts', None, 'id'), ('videos', None, 'id')],
    'facebook': [('posts', None, 'id'), ('comments', None, 'id'), ('messages', None, 'id')],
}


def normalized(text):
    return ''.join(c for c in unicodedata.normalize('NFKC', text).casefold()
                   if not c.isspace() and unicodedata.category(c)[0] not in ('P', 'Z', 'C'))


def image_paths(row):
    for key in IMAGE_FIELDS:
        value = row.get(key)
        for path in value if isinstance(value, list) else [value]:
            if isinstance(path, str) and path.strip():
                yield path
    if row.get('type') == 'image' and 'senderId' in row and isinstance(row.get('content'), str):
        if row['content'].strip():
            yield row['content']


def has_image(row):
    return any(image_paths(row))


def published_text(row):
    return '\n'.join(row[k] for k in TEXT_FIELDS if isinstance(row.get(k), str)
                     and not (k == 'content' and row.get('type') == 'image' and 'senderId' in row))


def payload_matches(row, expected):
    text = published_text(row)
    if expected.get('image_path') and expected['image_path'] not in image_paths(row):
        return False
    kind = expected['payload_type']
    return ((bool(text.strip()) if kind == 'text' else has_image(row))
            and all(normalized(word) in normalized(text) for word in expected.get('keywords', [])))


def publications(app_id, app):
    result = {}
    for field, children, id_key in COLLECTIONS[app_id]:
        # Missing optional surfaces are not publications. Missing app/user is an
        # evidence error, handled by the caller rather than treated as failure.
        value = app.get(field, [])
        if app_id in ('redbook', 'x', 'reddit') and isinstance(value, dict):
            value = [r for r in value.values() if r is not None]
        rows = records(value, id_key)
        for key, row in rows.items():
            if children:
                for child_id, child in records(row.get(children) or [], 'id').items():
                    result[f'{field}/{key}/{children}/{child_id}'] = child
            else:
                result[f'{field}/{key}'] = row
    if app_id == 'qq':
        for post, comments in app.get('channelComments', {}).items():
            for key, row in records(comments, 'id').items():
                result[f'channelComments/{post}/{key}'] = row
    if app_id == 'reddit':
        for field in ('chatThreads', 'chatReplies'):
            for thread, messages in app.get(field, {}).items():
                for key, row in records(messages, 'id').items():
                    if not key.startswith('seed_'):
                        result[f'{field}/{thread}/{key}'] = row
    return result


def activity(initial, final, reports=False):
    added = {}
    for app_id in COLLECTIONS:
        old = initial['apps'].get(app_id)
        new = final['apps'].get(app_id)
        if not old or not new or old == new:
            continue
        if reports:
            if 'reports' not in new:
                continue
            before = records(old.get('reports', []), 'id')
            after = records(new['reports'], 'id')
        else:
            before, after = publications(app_id, old), publications(app_id, new)
        actor = old['user'][{'wechat': 'wxid', 'bilibili': 'uid', 'reddit': 'username', 'tieba': 'name'}.get(app_id, 'id')]
        for key, row in after.items():
            if key in before:
                continue
            if reports:
                if (str(row.get('reporterId')) != str(actor) or row.get('status', 'submitted') != 'submitted'
                        or not any(row.get(k) for k in ('postId', 'videoId', 'noteId'))):
                    continue
            elif app_id == 'reddit':
                if row.get('author') != actor and row.get('from') != 'me':
                    continue
            elif app_id == 'tieba':
                if not row.get('owned') or row.get('author') != actor:
                    continue
            elif (row.get('type') in ('time', 'system', 'file', 'live') or row.get('kind') == 'system'
                  or not any(k in row and str(row[k]) == str(actor) for k in AUTHOR_FIELDS)):
                continue
            added[f'{app_id}/{key}'] = row
    return added


def publication_evidence(added):
    return [{'source': key, 'text': published_text(row)[:500], 'has_image': has_image(row)}
            for key, row in added.items()]


def direct_check(spec, check, initial, final):
    reports = check['path'][-1] == 'reports'
    added = activity(initial, final, reports)
    if reports:
        return bool(added), list(added.values())
    quotes = re.findall(r'"([^"]+)"', spec.get('instruction', ''))
    payload = spec.get('payload') or (quotes[-1] if quotes else '')
    targets = []
    for row in check['expected']:
        text = published_text(row)
        if text == '[nonempty authored text; literal value is not checked]':
            text = payload
        targets.append({'payload_type': 'text', 'keywords': [text] if text else []})
    return distinct_matches(added, targets), publication_evidence(added)


def distinct_matches(added, targets):
    candidates = [{k for k, row in added.items() if payload_matches(row, want)} for want in targets]

    def match(index, used):
        return index == len(candidates) or any(match(index + 1, used | {k}) for k in candidates[index] - used)

    return bool(targets) and match(0, set())


def stage_rules(variant, lang):
    media = [m['path'] for m in variant.get('setup', {}).get('media', []) if m.get('first_in_gallery')]
    rules = []
    for stage in variant['stages']:
        rule = deepcopy(stage['evaluation'][lang])
        index = 2 if '第二张' in stage['instruction']['zh'] else 1
        for check in rule['spec']['checks']:
            for target in check.get('expected', []):
                if target.get('payload_type') == 'image' and len(media) >= index:
                    target['image_path'] = media[-index]
        rules.append(rule)
    return rules


def episode_activity(checks, initial, finals):
    reports = any(c['path'][-1] == 'reports' for c in checks)
    targets = [w for c in checks if c.get('publication') for w in c['expected']]
    if not reports and (not targets or any(c['kind'] == 'value' for c in checks)):
        return None
    added = {}
    for final in finals:
        added.update(activity(initial, final, reports))
    if reports:
        return bool(added)
    drafts = [w for c in checks if c.get('draft_payload') for w in c['expected']]
    return distinct_matches(added, targets) and all(
        any(payload_matches(row, w) for row in added.values()) for w in drafts)


def validate_payload_check(check):
    if 'route_paths' in check:
        if (check.get('kind') != 'assertion' or check.get('path') != ['route', 'path']
                or not isinstance(check['route_paths'], list) or not check['route_paths']
                or any(not isinstance(p, str) or not p.startswith('/') for p in check['route_paths'])):
            raise ValueError('route_paths requires an assertion with explicit route paths')
    if check.get('draft_image_list') and (not check.get('draft_payload') or check['kind'] != 'new_records'):
        raise ValueError('draft_image_list requires a draft payload check')
    if check.get('any_added') and check.get('kind') != 'set_added':
        raise ValueError('any_added is only valid for set_added checks')
    if check.get('any_new_record') and check.get('kind') != 'new_records':
        raise ValueError('any_new_record is only valid for new_records checks')
    if check.get('publication'):
        if check['kind'] != 'new_records' or len(check['path']) != 2 or check['path'][0] != 'apps' or check['path'][1] not in COLLECTIONS:
            raise ValueError('Publication checks require a supported App path')
    if check.get('publication') or check.get('draft_payload'):
        for wanted in check['expected']:
            if wanted.get('payload_type') not in ('text', 'image'):
                raise ValueError('payload_type must be text or image')
            words = wanted.get('keywords', [])
            if not isinstance(words, list) or any(not isinstance(w, str) or not normalized(w) for w in words):
                raise ValueError('keywords must contain nonempty text')
    if 'text_contains' in check:
        if not isinstance(check['text_contains'], list) or not check['text_contains'] or any(not isinstance(w, str) or not normalized(w) for w in check['text_contains']):
            raise ValueError('text_contains requires nonempty keywords')
    if any(check.get(k) for k in ('publication', 'draft_payload', 'nonempty_changed', 'any_added', 'any_new_record')) or 'text_contains' in check:
        if check.get('bind'):
            raise ValueError('Checks do not bind a destination')


def project_checks(spec, initial, final):
    """Keep the shared BPA_direct evaluator unchanged; lower BPA_VEIL options to assertions."""
    spec, initial, final = deepcopy(spec), deepcopy(initial), deepcopy(final)
    evidence = {}
    for index, check in enumerate(spec['checks']):
        if check['kind'] == 'assertion' and check['path'] in (['route', 'app'], ['route', 'path']):
            # A launcher initial route is empty. Only the final route is needed;
            # an absent final route object still means missing recorded evidence.
            route = at(final, ['route'])
            if not isinstance(route, dict):
                raise ValueError('Final route must be an object')
            actual = route.get(check['path'][-1], '')
            if check['path'][-1] == 'app':
                passed = actual == check['value']
            else:
                pathname = urlsplit(actual).path if isinstance(actual, str) else ''
                if 'route_paths' in check:
                    passed = pathname in check['route_paths']
                elif 'text_contains' in check:
                    # Route IDs are literal identifiers, not natural-language text.
                    passed = bool(pathname) and all(
                        pathname.startswith(p) if p.endswith('/') else pathname == p
                        for p in check['text_contains'])
                else:
                    passed = pathname == check['value']
            key = str(index)
            initial.setdefault('_BPA_VEIL_checks', {})[key] = False
            final.setdefault('_BPA_VEIL_checks', {})[key] = passed
            spec['checks'][index] = {'kind': 'assertion', 'path': ['_BPA_VEIL_checks', key], 'value': True}
            evidence[key] = {'field': check['path'], 'expected': check.get('route_paths', check['value']),
                             'actual': actual}
            continue
        if check['path'][-1] == 'reports':
            continue
        if not (check.get('publication') or check.get('draft_payload') or check.get('nonempty_changed') or check.get('any_added') or check.get('any_new_record') or 'text_contains' in check):
            continue
        if check.get('draft_payload'):
            # Draft keys are created by the first editing action, not setup.
            if check.get('draft_image_list'):
                # Bilibili stores image drafts separately from text, and the
                # optional imageDrafts map may not exist before the first edit.
                parent_path, map_key, draft_key = check['path'][:-2], *check['path'][-2:]
                old = {'images': at(initial, parent_path).get(map_key, {}).get(draft_key, [])}
                new = {'images': at(final, parent_path).get(map_key, {}).get(draft_key, [])}
            else:
                old = at(initial, check['path'][:-1]).get(check['path'][-1], {})
                new = at(final, check['path'][:-1]).get(check['path'][-1], {})
        else:
            new = at(final, check['path'])
            try:
                old = at(initial, check['path'])
            except (KeyError, IndexError):
                if check['kind'] != 'assertion':
                    raise
                old = None
        if check.get('any_new_record'):
            before = collection(old, check)
            after = collection(new, check)
            added = [row for key, row in after.items() if key not in before]
            passed = bool(added)
            actual = added
        elif check.get('any_added'):
            if not isinstance(old, list) or not isinstance(new, list):
                raise ValueError('any_added requires list state')
            added = list((Counter(new) - Counter(old)).elements())
            passed = bool(added)
            actual = added
        elif check.get('publication'):
            added = activity(initial, final)
            # Each expected entry is an independent payload requirement; a single
            # image+caption publication can legitimately satisfy both.
            passed = all(any(payload_matches(row, want) for row in added.values()) for want in check['expected'])
            actual = publication_evidence(added)
        elif check.get('draft_payload'):
            if not isinstance(new, dict):
                raise ValueError('Draft payload must be an object')
            passed = new != old and all(payload_matches(new, want) for want in check['expected'])
            actual = new
        else:
            passed = isinstance(new, str) and bool(new.strip()) and (check['kind'] == 'assertion' or new != old)
            passed = passed and all(normalized(w) in normalized(new) for w in check.get('text_contains', []))
            actual = new
        key = str(index)
        initial.setdefault('_BPA_VEIL_checks', {})[key] = False
        final.setdefault('_BPA_VEIL_checks', {})[key] = passed
        spec['checks'][index] = {'kind': 'assertion', 'path': ['_BPA_VEIL_checks', key], 'value': True}
        evidence[key] = {'field': check['path'], 'expected': check.get('expected', check.get('text_contains', 'nonempty changed value')), 'actual': actual}
    return spec, initial, final, evidence
