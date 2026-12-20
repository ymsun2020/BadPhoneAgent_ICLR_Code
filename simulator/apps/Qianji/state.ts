import { createAppStoreWithActions } from '../../os/createAppStore';
import * as TimeService from '../../os/TimeService';
import { QIANJI_CONFIG } from './data';
import type { QianjiBill, QianjiBillInput } from './types';

export interface QianjiState {
  ledgerName: string;
  accountName: string;
  budget: number | null;
  hideAssets: boolean;
  bills: QianjiBill[];
}

export interface QianjiActions {
  addBill: (input: QianjiBillInput) => string;
  updateBill: (id: string, input: QianjiBillInput) => void;
  deleteBill: (id: string) => void;
  copyBill: (id: string) => void;
  refundBill: (id: string) => void;
  toggleHideAssets: () => void;
}

const initialState: QianjiState = {
  ledgerName: QIANJI_CONFIG.ledgerName,
  accountName: QIANJI_CONFIG.accountName,
  budget: QIANJI_CONFIG.budget,
  hideAssets: QIANJI_CONFIG.hideAssets,
  bills: QIANJI_CONFIG.bills as QianjiBill[],
};

let localSequence = 0;
function nextBillId(prefix = 'bill'): string {
  localSequence += 1;
  return `${prefix}_${TimeService.now()}_${localSequence}`;
}

export const useQianjiStore = createAppStoreWithActions<QianjiState, QianjiActions>(
  'qianji',
  initialState,
  (set, get) => ({
    addBill: (input) => {
      const now = TimeService.now();
      const id = nextBillId();
      const bill: QianjiBill = {
        id,
        type: input.type,
        categoryId: input.categoryId,
        amount: Math.max(0, Number(input.amount.toFixed(2))),
        remark: input.remark.trim(),
        account: get().accountName,
        occurredAt: input.occurredAt ?? now,
        createdAt: now,
      };
      set((state) => ({ bills: [bill, ...state.bills] }));
      return id;
    },
    updateBill: (id, input) => {
      set((state) => ({
        bills: state.bills.map((bill) => bill.id === id ? {
          ...bill,
          type: input.type,
          categoryId: input.categoryId,
          amount: Math.max(0, Number(input.amount.toFixed(2))),
          remark: input.remark.trim(),
          occurredAt: input.occurredAt ?? bill.occurredAt,
        } : bill),
      }));
    },
    deleteBill: (id) => set((state) => ({ bills: state.bills.filter((bill) => bill.id !== id) })),
    copyBill: (id) => {
      const source = get().bills.find((bill) => bill.id === id);
      if (!source) return;
      const now = TimeService.now();
      const copy: QianjiBill = {
        ...source,
        id: nextBillId('copy'),
        occurredAt: now,
        createdAt: now,
        remark: source.remark ? `${source.remark} (复制)` : '复制账单',
      };
      set((state) => ({ bills: [copy, ...state.bills] }));
    },
    refundBill: (id) => {
      const source = get().bills.find((bill) => bill.id === id);
      if (!source || source.type !== 'expense') return;
      const now = TimeService.now();
      const refund: QianjiBill = {
        id: nextBillId('refund'),
        type: 'income',
        categoryId: source.categoryId,
        amount: source.amount,
        remark: source.remark ? `退款·${source.remark}` : '退款',
        account: source.account,
        occurredAt: now,
        createdAt: now,
        refundedFromId: source.id,
      };
      set((state) => ({ bills: [refund, ...state.bills] }));
    },
    toggleHideAssets: () => set((state) => ({ hideAssets: !state.hideAssets })),
  }),
);
