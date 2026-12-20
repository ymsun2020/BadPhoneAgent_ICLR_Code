import * as TimeService from '../../os/TimeService';
import { DAYSMATTER_BOOKS } from './constants';
import type { BookId } from './types';

/** 某 timestamp 归一化到当天 00:00 的毫秒值 */
function startOfDay(timestamp: number): number {
  const d = TimeService.fromTimestamp(timestamp);
  return TimeService.fromLocalParts(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

/** 今天 00:00 */
export function todayStart(): number {
  const now = TimeService.getDate();
  return TimeService.fromLocalParts(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
}

/**
 * 天数派生（app 灵魂）：
 * 返回 { days, direction }
 * - direction 'past'：目标日在过去 → 「已经 days 天」
 * - direction 'future'：目标日在未来 → 「还有 days 天」
 * - direction 'today'：就是今天，days=0
 * days 恒为非负。真机规则：过去为正数、未来为倒数、同日「就是今天」。
 */
export function dayCount(targetDate: number): { days: number; direction: 'past' | 'future' | 'today' } {
  const diff = Math.round((todayStart() - startOfDay(targetDate)) / 86400000);
  if (diff === 0) return { days: 0, direction: 'today' };
  if (diff > 0) return { days: diff, direction: 'past' };
  return { days: -diff, direction: 'future' };
}

const WEEKDAY_KEYS = ['weekday_0', 'weekday_1', 'weekday_2', 'weekday_3', 'weekday_4', 'weekday_5', 'weekday_6'] as const;

/** '2026-07-21' */
export function formatDate(timestamp: number): string {
  const d = TimeService.fromTimestamp(timestamp);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** 返回星期几的 strings key，如 'weekday_2' */
export function weekdayKey(timestamp: number): (typeof WEEKDAY_KEYS)[number] {
  return WEEKDAY_KEYS[TimeService.fromTimestamp(timestamp).getDay()];
}

export function getBook(bookId: BookId) {
  return DAYSMATTER_BOOKS.find((b) => b.id === bookId) ?? DAYSMATTER_BOOKS[0];
}

/** 首页/详情排序：置顶优先，其次按目标日临近程度（|天数| 升序），再按创建时间新→旧 */
export function sortEvents<T extends { targetDate: number; pinned: boolean; createdAt: number }>(events: readonly T[]): T[] {
  return events.slice().sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    const da = Math.abs(dayCount(a.targetDate).days);
    const db = Math.abs(dayCount(b.targetDate).days);
    if (da !== db) return da - db;
    return b.createdAt - a.createdAt;
  });
}
