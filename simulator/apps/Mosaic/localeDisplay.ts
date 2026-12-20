import {getLocale} from '@/os/locale';

/** Display labels are localized without changing persisted timestamps or post bodies. */
export function formatCreatedLabel(value: string | undefined): string {
  if (!value || getLocale() !== 'en') return value || '';
  const labels: Record<string,string> = {'刚刚':'Just now','昨天':'Yesterday','置顶说明':'Pinned note'};
  return labels[value] ?? value.replace(/^(\d+)\s*小时$/, '$1h').replace(/^(\d+)\s*分钟$/, '$1m').replace(/^(\d+)\s*天$/, '$1d');
}
