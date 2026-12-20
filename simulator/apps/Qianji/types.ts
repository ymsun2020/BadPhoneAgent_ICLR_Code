export type BillType = 'expense' | 'income' | 'transfer';

export type CategoryId =
  | 'meals'
  | 'daily'
  | 'transport'
  | 'study'
  | 'coffee'
  | 'snack'
  | 'medical'
  | 'clothes'
  | 'travel'
  | 'donate'
  | 'phone'
  | 'gift'
  | 'fruit'
  | 'digital'
  | 'wine'
  | 'home'
  | 'car'
  | 'entertainment'
  | 'entertain'
  | 'sport'
  | 'other'
  | 'utilities';

export interface QianjiBill {
  id: string;
  type: BillType;
  categoryId: CategoryId;
  amount: number;
  remark: string;
  account: string;
  occurredAt: number;
  createdAt: number;
  refundedFromId?: string;
}

export interface QianjiBillInput {
  type: BillType;
  categoryId: CategoryId;
  amount: number;
  remark: string;
  occurredAt?: number;
}
