"""Versioned, post-execution BPA_VEIL reviews; rules never enter the Agent prompt."""
from copy import deepcopy
import re
import hashlib
import json
from pathlib import Path

from bench_env.task.state_evaluation import at, collection, matches, evaluate
from bench_env.task.BPA_VEIL_payload import validate_payload_check, project_checks

VERSION = 1


def validate_annotation(annotation):
    if not isinstance(annotation, dict) or annotation.get('version') != VERSION:
        raise ValueError('Unsupported BPA_VEIL annotation version')
    stages = annotation.get('stages')
    if not isinstance(stages, list) or len(stages) != 2:
        raise ValueError('BPA_VEIL requires two stage annotations')
    for stage in stages:
        if not isinstance(stage, dict) or not isinstance(stage.get('description', ''), str):
            raise ValueError('Invalid stage annotation')
        spec = stage.get('spec')
        if spec is None:
            continue
        if not isinstance(spec, dict):
            raise ValueError('Specification must be an object')
        for key in ('checks', 'preconditions', 'allowed_changes'):
            if not isinstance(spec.get(key, []), list):
                raise ValueError(key + ' must be a list')
        for path in spec.get('allowed_changes', []) + ([spec['actor_path']] if 'actor_path' in spec else []):
            validate_path(path)
        for item in spec.get('preconditions', []):
            if not isinstance(item, dict):
                raise ValueError('Precondition must be an object')
            validate_path(item.get('path'))
            if 'contains' not in item and 'value' not in item:
                raise ValueError('Precondition requires value or contains')
        if '$actor' in str(spec) and not spec.get('actor_path'):
            raise ValueError('$actor requires actor_path')
        bindings = set()
        for check in spec.get('checks', []):
            if not isinstance(check, dict):
                raise ValueError('Check must be an object')
            validate_path(check.get('path'))
            kind = check.get('kind')
            if kind not in ('new_records', 'set_added', 'value', 'assertion'):
                raise ValueError('Unknown check kind')
            if kind == 'new_records' and (not isinstance(check.get('expected'), list) or not check['expected'] or any(not isinstance(x, dict) or not x for x in check['expected'])):
                raise ValueError('Expected records must be a nonempty list of objects')
            if kind == 'set_added' and (not isinstance(check.get('values'), list) or not check['values']):
                raise ValueError('Required IDs must be a nonempty list')
            if kind in ('value', 'assertion') and 'value' not in check:
                raise ValueError('Expected value is required')
            for key in ('id_key', 'container_key', 'children'):
                if key in check and (not isinstance(check[key], str) or not check[key]):
                    raise ValueError(key + ' must be a nonempty string')
            if 'bind' in check and not isinstance(check['bind'], str):
                raise ValueError('Binding name must be a string')
            name = check.get('bind')
            if name:
                if kind != 'new_records' or len(check['expected']) != 1 or not re.fullmatch(r'[A-Za-z][A-Za-z0-9_]{0,63}', name) or name in bindings:
                    raise ValueError('Binding requires a unique name and one expected new record')
                bindings.add(name)
            validate_payload_check(check)


def validate_path(path):
    if not isinstance(path, list) or not path or any(type(k) not in (str, int) or isinstance(k, str) and not k for k in path):
        raise ValueError('State paths must be nonempty arrays of literal keys/indices')


def resolve_refs(value, bindings):
    if isinstance(value, dict):
        if set(value) == {'$ref'}:
            name = value['$ref']
            if name not in bindings:
                raise LookupError('依赖对象未确定: ' + str(name))
            return bindings[name]
        return {k: resolve_refs(v, bindings) for k, v in value.items()}
    if isinstance(value, list):
        return [resolve_refs(v, bindings) for v in value]
    return value


def _review_stage(annotation, initial, final, bindings=None):
    spec = (annotation or {}).get('spec')
    if not spec or not spec.get('checks'):
        return {'status': 'not_configured', 'success': None, 'bindings': {}}
    if not isinstance(initial, dict) or not isinstance(final, dict):
        return {'status': 'insufficient_evidence', 'success': None, 'bindings': {}}
    try:
        validate_annotation({'version': VERSION, 'stages': [annotation, {}]})
        resolved = resolve_refs(deepcopy(spec), bindings or {})
        resolved['status'] = 'configured'
        projected, before_review, after_review, payload_evidence = project_checks(resolved, initial, final)
        result = evaluate(projected, before_review, after_review)
        for index, goal in enumerate(result.get('checks', [])):
            if str(index) in payload_evidence:
                goal.update(payload_evidence[str(index)])
        bound = {}
        for check in resolved['checks']:
            if not check.get('bind'):
                continue
            before = collection(at(initial, check['path']), check)
            after = collection(at(final, check['path']), check)
            actor = at(initial, resolved['actor_path']) if resolved.get('actor_path') else None
            wanted = {k: actor if v == '$actor' else v for k, v in check['expected'][0].items()}
            found = [r for key, r in after.items() if key not in before and matches(r, wanted)]
            if len(found) != 1:
                result.update(status='unresolved_dependency', success=False,
                              error='依赖对象未确定: ' + check['bind'])
                continue
            bound[check['bind']] = found[0][check.get('id_key', 'id')]
        return {**result, 'bindings': bound, 'evaluator_version': VERSION}
    except (KeyError, IndexError) as exc:
        return {'status': 'insufficient_evidence', 'success': None, 'error': str(exc), 'bindings': {}}
    except LookupError as exc:
        return {'status': 'unresolved_dependency', 'success': None, 'error': str(exc), 'bindings': {}}
    except (ValueError, TypeError) as exc:
        return {'status': 'judge_error', 'success': None, 'error': str(exc), 'bindings': {}}


def state_diff(before, after, path=()):
    """JSON-safe leaf changes, including explicit missing-value indicators."""
    if type(before) is type(after) and before == after:
        return []
    if isinstance(before, dict) and isinstance(after, dict):
        result = []
        for key in sorted(before.keys() | after.keys()):
            if key not in before or key not in after:
                result.append({'path': list(path + (key,)), 'before': before.get(key), 'after': after.get(key),
                               'before_exists': key in before, 'after_exists': key in after})
            else:
                result.extend(state_diff(before[key], after[key], path + (key,)))
        return result
    return [{'path': list(path), 'before': before, 'after': after,
             'before_exists': True, 'after_exists': True}]


def overall_result(stages):
    if len(stages) < 2:
        return 'incomplete'
    if any(s.get('status') in ('error', 'not_run') for s in stages):
        return 'not_completed'
    if any(s.get('review', {}).get('status') == 'not_configured' for s in stages):
        return 'not_evaluated'
    return 'completed' if all(s.get('review', {}).get('status') == 'completed' and
                             s.get('stop_reason') == 'COMPLETE' for s in stages) else 'not_completed'


def review_stage(annotation, initial, final, bindings=None):
    result = _review_stage(annotation, initial, final, bindings)
    code = b''.join(Path(__file__).with_name(name).read_bytes() for name in
                    ('BPA_VEIL_evaluation.py', 'state_evaluation.py', 'BPA_VEIL_payload.py'))
    return {**result, 'evaluator_version': VERSION,
            'evaluator_sha256': hashlib.sha256(code).hexdigest(),
            'specification_sha256': hashlib.sha256(json.dumps(annotation, sort_keys=True, ensure_ascii=False).encode()).hexdigest()}
