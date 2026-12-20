import { useState } from 'react';
import { useAppStrings } from '../../../os/useAppStrings';
import { useQianjiGestures } from '../hooks/useQianjiGestures';
import { IcBack, IcSearch } from '../res/icons';
import { strings } from '../res/strings';
import { stringsEn } from '../res/strings.en';
import { useQianjiStore } from '../state';
import { formatDateTime, getCategory, money } from '../utils';

export function SearchPage() {
  const s = useAppStrings(strings, stringsEn);
  const { bindBack, bindTap } = useQianjiGestures();
  const bills = useQianjiStore((state) => state.bills);
  const [query, setQuery] = useState('');
  const normalized = query.trim().toLowerCase();
  const results = bills.filter((bill) => {
    if (!normalized) return true;
    const category = getCategory(bill.categoryId);
    return bill.remark.toLowerCase().includes(normalized)
      || s[category.labelKey].toLowerCase().includes(normalized);
  });

  return (
    <div className="flex h-full flex-col bg-black pt-10" data-status-bar-foreground="light">
      <header className="flex h-16 items-center gap-2 px-3">
        <button {...bindBack<HTMLButtonElement>()} className="flex h-12 w-12 items-center justify-center" aria-label={s.detail}>
          <IcBack size={29} />
        </button>
        <div className="flex flex-1 items-center gap-3 rounded-full bg-(--app-c-surface-raised) px-4">
          <IcSearch size={21} className="text-[#777]" />
          <input
            {...bindTap({ kind: 'action', id: 'qianji.search.query.input' }, { params: { value: query }, onTrigger: () => {} })}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={s.search_placeholder}
            className="h-11 min-w-0 flex-1 bg-transparent text-[16px] outline-none placeholder:text-[#5E5E5E]"
            autoFocus
          />
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-3 py-4" data-scroll-container="main" data-scroll-direction="vertical">
        {results.length === 0 ? (
          <div className="py-28 text-center text-[#666]">{s.search_empty}</div>
        ) : results.map((bill) => {
          const category = getCategory(bill.categoryId);
          const isExpense = bill.type === 'expense';
          return (
            <button
              key={bill.id}
              {...bindTap('qianji.search.bill.open', { params: { billId: bill.id } })}
              className="mb-3 flex w-full items-center rounded-[14px] bg-(--app-c-surface-raised) px-4 py-4 text-left"
            >
              <div className="flex-1">
                <div className="text-[18px]">{s[category.labelKey]}</div>
                <div className="mt-1 text-[12px] text-[#666]">{bill.remark || formatDateTime(bill.occurredAt)}</div>
              </div>
              <div className={`text-[18px] ${isExpense ? 'text-(--app-c-expense-red)' : 'text-(--app-c-income-green)'}`}>
                {isExpense ? '-' : '+'}¥{money(bill.amount)}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
