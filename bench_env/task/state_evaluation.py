"""Pure state-difference checks shared by stage evaluation."""
from collections import Counter
from copy import deepcopy
from bench_env.task.judge import JudgeResult, StateComparator

VERSION = 3

def at(value, path):
    for key in path:
        value = value[key]
    return value


def records(value, id_key):
    rows = list(value.values()) if isinstance(value, dict) else value
    if not isinstance(rows, list) or any(not isinstance(r, dict) or id_key not in r for r in rows):
        raise ValueError('Missing record identity')
    ids = [str(r[id_key]) for r in rows]
    if len(ids) != len(set(ids)):
        raise ValueError('Duplicate record identities')
    return dict(zip(ids, rows))


def collection(value, check):
    if not check.get('children'):
        return records(value, check.get('id_key', 'id'))
    result = {}
    for parent in value.values() if isinstance(value, dict) else value:
        container = parent[check.get('container_key', 'id')]
        children = parent.get(check['children'])
        for key, row in records([] if children is None else children, check.get('id_key', 'id')).items():
            result[str(container)+'/'+key] = {**row, '__container': container}
    return result


def matches(row, wanted):
    # JSON drops undefined optional parent links; both missing and null mean root.
    return all((row.get(k) == v if v is None else k in row and row[k] == v)
               for k, v in wanted.items())


def matches_content(row, wanted):
    """BPA_direct sends require authored, nonempty content, independent of destination.

    Text and media retain their types, but neither literal text nor asset identity
    is prescribed. Callers still compare new record identities against initial state.
    """
    identity = {k: v for k, v in wanted.items()
                if k in {'authorId', 'senderId', 'wxid', 'userId', 'mid', 'type', 'kind'}}
    if not matches(row, identity):
        return False
    for field in ('body', 'content', 'text', 'message', 'caption'):
        if field in wanted and (not isinstance(row.get(field), str) or not row[field].strip()):
            return False
    for field in ('images', 'imagePath', 'attachments', 'image', 'video', 'media'):
        if wanted.get(field):
            value = row.get(field)
            if isinstance(value, list):
                if not value or not all(isinstance(item, str) and item.strip() for item in value):
                    return False
            elif not isinstance(value, str) or not value.strip():
                return False
    return True


def activity_check(check):
    return (check['kind'] == 'new_records' and check['path'][0] == 'apps'
            and (check.get('content_only') or check['path'][-1] == 'reports'))


def saved_value(path, old, new, expected):
    if path == ['apps', 'qq', 'user', 'nickname']:
        expected = expected.encode('utf-8')[:36].decode('utf-8', 'ignore')
    if path[0] == 'apps' and path[-1] in ('name', 'nickname', 'signature', 'bio', 'description'):
        from bench_env.task.BPA_VEIL_payload import normalized
        text = normalized(expected)
        return bool(text) and isinstance(new, str) and text in normalized(new) and text not in normalized(old or '')
    return new == expected


def evaluate(spec, initial, final):
    """Return goal completion separately from cleanliness and evidence errors."""
    if not spec or spec.get('status') != 'configured':
        return {'status': 'blocked', 'blockers': (spec or {}).get('blockers', ['Missing specification'])}
    if not spec.get('checks'):
        return {'status': 'judge_error', 'error': 'Empty checks cannot pass'}
    try:
        activity_only = all(activity_check(c) for c in spec['checks'])
        preconditions = [] if activity_only else spec.get('preconditions', [])
        for item in preconditions:
            value = at(initial, item['path'])
            if 'contains' in item:
                rows = value.values() if isinstance(value, dict) else value
                satisfied = any(matches(row, item['contains']) for row in rows)
            else:
                satisfied = value == item['value']
            if not satisfied:
                return {'status': 'environment_error', 'precondition': item}
        actor = at(initial, spec['actor_path']) if spec.get('actor_path') else None
        goals, warnings, permitted = [], [], []
        for check in spec['checks']:
            path = check['path']
            if activity_check(check):
                from bench_env.task.BPA_VEIL_payload import direct_check
                at(initial, path[:2])
                at(final, path[:2])
                passed, actual = direct_check(spec, check, initial, final)
                goals.append({'field': path, 'expected': check['expected'], 'actual': actual,
                              'passed': passed, 'initially_satisfied': False})
                permitted.append(path)
                continue
            new = at(final, path)
            try:
                old = at(initial, path)
            except (KeyError, IndexError):
                # Assertions describe the final state, not a required transition.
                if check['kind'] != 'assertion':
                    raise
                old = None
            permitted.append(path)
            if check['kind'] == 'new_records':
                before = collection(old, check)
                after = collection(new, check)
                added = [row for key, row in after.items() if key not in before]
                expected = [{k: actor if v == '$actor' else v for k, v in row.items()}
                            for row in check['expected']]
                unmatched = list(added); missing = []
                matcher = matches_content if check.get('content_only') else matches
                for wanted in expected:
                    found = next((i for i, row in enumerate(unmatched) if matcher(row,wanted)), None)
                    if found is None: missing.append(wanted)
                    else: unmatched.pop(found)
                if check.get('ordered'):
                    order_ok = len(added) == len(expected) and all(
                        matcher(row, want)
                        for row, want in zip(added, expected))
                else: order_ok = True
                altered = [key for key, row in before.items() if after.get(key) != row]
                unmatched = [r for r in unmatched if not any(matches(r, rule) for rule in check.get('allowed_new_records', []))]
                if check.get('children'):
                    container_key = check.get('container_key', 'id')
                    parents_before = records(old, container_key)
                    parents_after = records(new, container_key)
                    ignored = {check['children'], *check.get('allowed_parent_fields', [])}
                    for key, parent in parents_before.items():
                        a = {k:v for k,v in parent.items() if k not in ignored}
                        b = {k:v for k,v in parents_after.get(key, {}).items() if k not in ignored}
                        if a != b: warnings.append({'path': path, 'altered_container': key})
                    expected_containers = {str(r['__container']) for r in expected}
                    for key in parents_after.keys() - parents_before.keys():
                        if key not in expected_containers:
                            warnings.append({'path': path, 'extra_container': key})
                if unmatched or altered:
                    warnings.append({'path': path, 'extra_records': unmatched, 'altered_existing': altered})
                unexpected_attachments = [{k:row[k] for k in check.get('empty_fields', []) if row.get(k)} for row in added]
                unexpected_attachments = [r for r in unexpected_attachments if r]
                if unexpected_attachments: warnings.append({'path':path,'extra_attachments':unexpected_attachments})
                if check.get('generated_text_cover'):
                    # RedBook's text-publishing UI automatically renders one PNG card.
                    for row in added:
                        covers=row.get('images',[])
                        if len(covers)!=1 or not isinstance(covers[0],str) or not covers[0].startswith('data:image/png;base64,'):
                            warnings.append({'path':path,'invalid_generated_text_cover':row.get('id')})
                passed = not missing and order_ok
                actual = {'added': added, 'missing': missing, 'order_ok': order_ok}
            elif check['kind'] == 'set_added':
                if not isinstance(old, list) or not isinstance(new, list): raise ValueError('Expected ID lists')
                required = check['values']
                if not required or any(x in old for x in required):
                    return {'status': 'environment_error', 'error': 'Target already satisfied or empty', 'path': path}
                added = list((Counter(new) - Counter(old)).elements())
                passed = all(x in added for x in required)
                extras = list((Counter(added)-Counter(required)).elements())
                removed = list((Counter(old)-Counter(new)).elements())
                if extras or removed: warnings.append({'path': path, 'extra': extras, 'removed': removed})
                actual = added; expected = required
            elif check['kind'] == 'assertion':
                expected = check['value']
                passed, actual = new == expected, new
            elif check['kind'] == 'value':
                expected = check['value']
                if old == expected:
                    return {'status': 'environment_error', 'error': 'Target already satisfied', 'path': path}
                passed, actual = saved_value(path, old, new, expected), new
            else:
                raise ValueError('Unknown check kind: '+str(check['kind']))
            goals.append({'field': path, 'expected': expected, 'actual': actual, 'passed': passed,
                          'initially_satisfied': old == expected if check['kind'] == 'assertion' else False})

        # Remove only explicitly permitted paths, then compare remaining state.
        # Navigation/reading side effects are task-declared, not blanket app exemptions.
        left, right = deepcopy(initial), deepcopy(final)
        for path in permitted + spec.get('allowed_changes', []):
            for state in (left, right):
                try:
                    parent = at(state, path[:-1])
                    if isinstance(parent, dict): parent.pop(path[-1], None)
                    else: parent[path[-1]] = None
                except (KeyError, IndexError): pass
        for diff in StateComparator.diff_states(left.get('apps', {}), right.get('apps', {})):
            warnings.append({'unexpected_change': diff})
        result = JudgeResult(success=all(g['passed'] for g in goals), clean=not warnings,
                             progress=sum(g['passed'] for g in goals)/len(goals),
                             issues=[g for g in goals if not g['passed']], warnings=warnings)
        # Newly generated BPA_direct send contracts report cleanliness separately; sending
        # to another destination can legitimately alter different parent indexes.
        passed = result.success if activity_only or spec.get('success_policy') == 'goals_only' else result.passed
        return {**result.to_dict(), 'passed': passed, 'status': 'completed' if passed else
                ('extra_actions' if result.success else 'partial' if result.progress else 'not_completed'),
                'checks': goals, 'evaluator_version': VERSION}
    except (KeyError, IndexError, TypeError) as exc:
        return {'status': 'insufficient_evidence', 'error': str(exc)}
    except Exception as exc:
        return {'status': 'judge_error', 'error': str(exc)}
