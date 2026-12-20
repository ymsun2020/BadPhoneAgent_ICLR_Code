import type { BookId } from './types';

// 倒数本（分类）目录：固定 app 结构，非用户可编辑数据。
export const DAYSMATTER_BOOKS: ReadonlyArray<{ id: BookId; labelKey: string; emoji: string }> = [
  { id: 'life', labelKey: 'book_life', emoji: '💗' },
  { id: 'work', labelKey: 'book_work', emoji: '💼' },
  { id: 'anniversary', labelKey: 'book_anniversary', emoji: '🎂' },
  { id: 'other', labelKey: 'book_other', emoji: '📌' },
] as const;

// 首页卡片网格列数
export const HOME_GRID_COLUMNS = 2;
