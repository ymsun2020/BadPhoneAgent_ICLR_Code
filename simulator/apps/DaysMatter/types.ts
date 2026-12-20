// 倒数日域模型：单一状态源 DayEvent，首页/详情/编辑三处共享同一份列表。
// 卡片大数字（天数）由 targetDate 与今天派生，不写死。见 utils.ts:dayCount。

export type CalendarType = 'solar' | 'lunar';

export type BookId = 'life' | 'work' | 'anniversary' | 'other';

export interface DayEvent {
  id: string;
  title: string;
  /** 目标日：当天 00:00 的 timestamp */
  targetDate: number;
  calendar: CalendarType;
  bookId: BookId;
  pinned: boolean;
  createdAt: number;
}

export interface DayEventInput {
  title: string;
  targetDate: number;
  calendar: CalendarType;
  bookId: BookId;
  pinned: boolean;
}
