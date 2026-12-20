import * as TimeService from '../../../os/TimeService';
import { todayStart } from '../utils';
import type { CalendarType, BookId, DayEvent } from '../types';
import defaults from './defaults.json';

const DAY_MS = 86400000;

// 把 defaults.json 的相对天数偏移(dayOffset)在加载时折算成绝对 targetDate。
// dayOffset > 0 → 未来(倒数)，< 0 → 过去(已经)。首次加载后随状态持久化。
export const DAYSMATTER_CONFIG = {
  events: defaults.events.map((e, index): DayEvent => ({
    id: e.id,
    title: e.title,
    targetDate: todayStart() + e.dayOffset * DAY_MS,
    calendar: e.calendar as CalendarType,
    bookId: e.bookId as BookId,
    pinned: e.pinned,
    createdAt: TimeService.now() - (defaults.events.length - index) * 1000,
  })),
};
