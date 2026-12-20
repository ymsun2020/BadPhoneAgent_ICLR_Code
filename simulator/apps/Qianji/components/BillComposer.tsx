import { useMemo, useState } from 'react';
import * as TimeService from '../../../os/TimeService';
import { useAppStrings } from '../../../os/useAppStrings';
import { QIANJI_CATEGORIES } from '../constants';
import { useQianjiGestures } from '../hooks/useQianjiGestures';
import {
  IcBackspace,
  IcClose,
} from '../res/icons';
import { stringsEn } from '../res/strings.en';
import { strings } from '../res/strings';
import type { BillType, CategoryId, QianjiBill, QianjiBillInput } from '../types';
import { IconRenderer } from './IconRenderer';

interface BillComposerProps {
  mode: 'add' | 'edit';
  initialBill?: QianjiBill;
  onSave: (input: QianjiBillInput, continueAdding: boolean) => void;
}

const CALCULATOR_KEYS = ['1', '2', '3', 'delete', '4', '5', '6', '-', '7', '8', '9', '+', 'continue', '0', '.', 'save'] as const;

function evaluateExpression(expression: string): number {
  const parts = expression.split(/([+-])/).filter(Boolean);
  if (parts.length === 0) return 0;
  let total = Number(parts[0]) || 0;
  for (let index = 1; index < parts.length - 1; index += 2) {
    const value = Number(parts[index + 1]) || 0;
    total = parts[index] === '+' ? total + value : total - value;
  }
  return Math.max(0, total);
}

function appendCalculatorKey(expression: string, key: string): string {
  if (key === 'delete') return expression.slice(0, -1);
  if (key === '+' || key === '-') {
    if (!expression) return '';
    return /[+-]$/.test(expression) ? `${expression.slice(0, -1)}${key}` : `${expression}${key}`;
  }
  if (key === '.') {
    const segment = expression.split(/[+-]/).at(-1) ?? '';
    if (segment.includes('.')) return expression;
    return `${expression}${segment ? '.' : '0.'}`;
  }
  return expression.length >= 14 ? expression : `${expression}${key}`;
}

export function BillComposer({ mode, initialBill, onSave }: BillComposerProps) {
  const s = useAppStrings(strings, stringsEn);
  const { bindTap, bindBack } = useQianjiGestures();
  const [billType, setBillType] = useState<BillType>(initialBill?.type ?? 'expense');
  const [categoryId, setCategoryId] = useState<CategoryId>(initialBill?.categoryId ?? 'meals');
  const [remark, setRemark] = useState(initialBill?.remark ?? '');
  const [expression, setExpression] = useState(initialBill ? initialBill.amount.toFixed(2) : '');
  const amount = useMemo(() => evaluateExpression(expression), [expression]);
  const now = TimeService.getDate();
  const timeLabel = `${s.today} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  const submit = (continueAdding: boolean) => {
    if (amount <= 0) return;
    onSave({ type: billType, categoryId, amount, remark, occurredAt: initialBill?.occurredAt }, continueAdding);
    if (continueAdding && mode === 'add') {
      setExpression('');
      setRemark('');
    }
  };

  const typeBindings = {
    expense: mode === 'edit'
      ? bindTap({ kind: 'action', id: 'qianji.edit.type.select.expense' }, { onTrigger: () => setBillType('expense') })
      : bindTap({ kind: 'action', id: 'qianji.add.type.select.expense' }, { onTrigger: () => setBillType('expense') }),
    income: mode === 'edit'
      ? bindTap({ kind: 'action', id: 'qianji.edit.type.select.income' }, { onTrigger: () => setBillType('income') })
      : bindTap({ kind: 'action', id: 'qianji.add.type.select.income' }, { onTrigger: () => setBillType('income') }),
    transfer: mode === 'edit'
      ? bindTap({ kind: 'action', id: 'qianji.edit.type.select.transfer' }, { onTrigger: () => setBillType('transfer') })
      : bindTap({ kind: 'action', id: 'qianji.add.type.select.transfer' }, { onTrigger: () => setBillType('transfer') }),
  };

  const handleCalculatorKey = (key: typeof CALCULATOR_KEYS[number]) => {
    if (key === 'save') return submit(false);
    if (key === 'continue') return submit(true);
    setExpression((current) => appendCalculatorKey(current, key));
  };

  return (
    <div className="flex h-full flex-col bg-black pt-10" data-status-bar-foreground="light">
      <header className="flex h-(--app-toolbar-height) shrink-0 items-center border-b border-white/5 px-2">
        <button {...bindBack<HTMLButtonElement>()} className="flex h-12 w-12 items-center justify-center" aria-label={s.detail}>
          <IcClose size={26} />
        </button>
        {mode === 'edit' ? (
          <div className="px-4 text-[22px] font-semibold">{s.modify}</div>
        ) : (
          <div className="grid flex-1 grid-cols-3 self-stretch">
            {(['expense', 'income', 'transfer'] as const).map((type) => (
              <button
                key={type}
                {...typeBindings[type]}
                className={`relative text-[20px] ${billType === type ? 'text-[#D5D5D5]' : 'text-[#5B5B5B]'}`}
              >
                {s[type]}
                {billType === type && <span className="absolute inset-x-7 bottom-0 h-[3px] bg-[#D5D5D5]" />}
              </button>
            ))}
          </div>
        )}
        <div className="h-12 w-12" />
      </header>

      <section className="h-[310px] shrink-0 overflow-y-auto bg-(--app-c-surface-raised) px-1 py-2">
        <div className="grid grid-cols-5">
          {QIANJI_CATEGORIES.map((category) => {
            const selected = category.id === categoryId;
            const categoryBinding = mode === 'edit'
              ? bindTap({ kind: 'action', id: 'qianji.edit.category.pick' }, { params: { categoryId: category.id }, onTrigger: () => setCategoryId(category.id) })
              : bindTap({ kind: 'action', id: 'qianji.add.category.pick' }, { params: { categoryId: category.id }, onTrigger: () => setCategoryId(category.id) });
            return (
              <button key={category.id} {...categoryBinding} className="flex h-[72px] min-w-0 flex-col items-center justify-center gap-1">
                <span className={`flex h-9 w-9 items-center justify-center rounded-full ${selected ? 'bg-[#17314E] text-(--app-c-accent-blue)' : 'text-[#B8B8B8]'}`}>
                  <IconRenderer name={category.icon} size={23} />
                </span>
                <span className={`max-w-full truncate px-1 text-[11px] ${selected ? 'text-(--app-c-accent-blue)' : 'text-[#C1C1C1]'}`}>
                  {s[category.labelKey]}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="flex min-h-0 flex-1 flex-col bg-black px-2 pb-2 pt-2">
        <div className="flex h-11 items-center gap-3 px-2">
          <input
            {...(mode === 'edit'
              ? bindTap({ kind: 'action', id: 'qianji.edit.remark.input' }, { params: { value: remark }, onTrigger: () => {} })
              : bindTap({ kind: 'action', id: 'qianji.add.remark.input' }, { params: { value: remark }, onTrigger: () => {} }))}
            value={remark}
            onChange={(event) => setRemark(event.target.value)}
            className="min-w-0 flex-1 bg-transparent text-[15px] text-[#BEBEBE] outline-none placeholder:text-[#555]"
            placeholder={s.remark_placeholder}
          />
          <div className="text-[28px] text-(--app-c-expense-red)">{amount.toFixed(expression.includes('.') ? 2 : 1)}</div>
        </div>
        <div className="flex h-11 items-center gap-2 overflow-hidden px-1 text-[13px] text-[#C3C3C3]">
          {[s.account, timeLabel, s.reimbursable, s.image, s.discount].map((label) => (
            <span key={label} className="whitespace-nowrap rounded-full bg-(--app-c-surface-button) px-3 py-2">{label}</span>
          ))}
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-4 gap-2 pt-2">
          {CALCULATOR_KEYS.map((key) => {
            const isSave = key === 'save';
            const isContinue = key === 'continue';
            const actionBinding = key === 'save'
              ? (mode === 'edit'
                ? bindTap({ kind: 'action', id: 'qianji.edit.bill.submit' }, { params: { billId: initialBill?.id ?? '' }, onTrigger: () => handleCalculatorKey(key) })
                : bindTap({ kind: 'action', id: 'qianji.add.bill.submit' }, { onTrigger: () => handleCalculatorKey(key) }))
              : key === 'continue'
                ? bindTap({ kind: 'action', id: 'qianji.add.continue.submit' }, { onTrigger: () => handleCalculatorKey(key) })
                : (mode === 'edit'
                  ? bindTap({ kind: 'action', id: 'qianji.edit.calculator.input' }, { params: { value: key }, onTrigger: () => handleCalculatorKey(key) })
                  : bindTap({ kind: 'action', id: 'qianji.add.calculator.input' }, { params: { value: key }, onTrigger: () => handleCalculatorKey(key) }));
            return (
              <button
                key={key}
                {...actionBinding}
                disabled={mode === 'edit' && isContinue}
                className={`flex min-h-[48px] items-center justify-center rounded-xl text-[22px] disabled:opacity-0 ${isSave ? 'bg-(--app-c-expense-red) text-white' : 'bg-(--app-c-surface-raised) text-[#D4D4D4]'}`}
              >
                {key === 'delete' ? <IcBackspace size={21} /> : isContinue ? s.save_continue : isSave ? s.save : key}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
