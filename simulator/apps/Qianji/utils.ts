import * as TimeService from '../../os/TimeService';
import { QIANJI_CATEGORIES } from './constants';
import type { CategoryId, QianjiBill } from './types';

export function getCategory(categoryId: CategoryId) {
  return QIANJI_CATEGORIES.find((category) => category.id === categoryId) ?? QIANJI_CATEGORIES[0];
}

export function formatMonth(timestamp = TimeService.now()): string {
  const date = TimeService.fromTimestamp(timestamp);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

export function formatDateTime(timestamp: number): string {
  const date = TimeService.fromTimestamp(timestamp);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}

export function isInCurrentMonth(timestamp: number): boolean {
  const target = TimeService.fromTimestamp(timestamp);
  const now = TimeService.getDate();
  return target.getFullYear() === now.getFullYear() && target.getMonth() === now.getMonth();
}

export function billTotals(bills: readonly QianjiBill[]) {
  const expense = bills.filter((bill) => bill.type === 'expense').reduce((sum, bill) => sum + bill.amount, 0);
  const income = bills.filter((bill) => bill.type === 'income').reduce((sum, bill) => sum + bill.amount, 0);
  return { expense, income, balance: income - expense };
}

export function money(value: number): string {
  return value.toFixed(2);
}

export function signedYen(value: number): string {
  return `${value < 0 ? '-' : ''}¥${money(Math.abs(value))}`;
}

export function recentSevenDays(bills: readonly QianjiBill[]) {
  const now = TimeService.getDate();
  return Array.from({ length: 7 }, (_, index) => {
    const offset = index - 6;
    const day = TimeService.fromLocalParts(now.getFullYear(), now.getMonth(), now.getDate() + offset);
    const total = bills
      .filter((bill) => {
        if (bill.type !== 'expense') return false;
        const date = TimeService.fromTimestamp(bill.occurredAt);
        return date.getFullYear() === day.getFullYear()
          && date.getMonth() === day.getMonth()
          && date.getDate() === day.getDate();
      })
      .reduce((sum, bill) => sum + bill.amount, 0);
    return { day, total };
  });
}
