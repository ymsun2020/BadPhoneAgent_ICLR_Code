import { useAppStrings } from '../../../os/useAppStrings';
import { getCategory, billTotals, formatMonth, isInCurrentMonth, money } from '../utils';
import { useQianjiGestures } from '../hooks/useQianjiGestures';
import { IcBack, IcDown, IcEmpty } from '../res/icons';
import { strings } from '../res/strings';
import { stringsEn } from '../res/strings.en';
import { useQianjiStore } from '../state';

export function StatisticsPage() {
  const s = useAppStrings(strings, stringsEn);
  const { bindBack } = useQianjiGestures();
  const bills = useQianjiStore((state) => state.bills).filter((bill) => isInCurrentMonth(bill.occurredAt));
  const totals = billTotals(bills);
  const expenseByCategory = bills
    .filter((bill) => bill.type === 'expense')
    .reduce<Record<string, number>>((acc, bill) => ({ ...acc, [bill.categoryId]: (acc[bill.categoryId] ?? 0) + bill.amount }), {});
  const categoryRows = Object.entries(expenseByCategory).sort((left, right) => right[1] - left[1]);

  return (
    <div className="h-full overflow-y-auto bg-black pb-10 pt-10" data-status-bar-foreground="light" data-scroll-container="main" data-scroll-direction="vertical">
      <header className="flex h-14 items-center px-3">
        <button {...bindBack<HTMLButtonElement>()} className="flex h-12 w-12 items-center justify-center" aria-label={s.detail}>
          <IcBack size={29} />
        </button>
        <div className="mx-auto flex rounded-xl bg-(--app-c-surface-raised) p-1 text-[18px]">
          <span className="rounded-lg bg-[#222] px-7 py-2">{s.month}</span>
          <span className="px-7 py-2 text-[#777]">{s.year}</span>
        </div>
        <div className="w-12" />
      </header>

      <div className="mt-5 flex items-center justify-center gap-2 text-[23px]">{formatMonth()} <IcDown size={20} /></div>

      <section className="mx-6 mt-6 rounded-[14px] bg-(--app-c-surface-raised) px-5 py-6">
        <h1 className="text-center text-[21px]">{s.overview}</h1>
        <div className="mt-8 grid grid-cols-3 text-center">
          <div><div className="text-[#666]">{s.expense}</div><div className="mt-2 text-[23px]">{money(totals.expense)}</div></div>
          <div><div className="text-[#666]">{s.balance}</div><div className="mt-2 text-[23px]">{money(totals.balance)}</div></div>
          <div><div className="text-[#666]">{s.income}</div><div className="mt-2 text-[23px]">{money(totals.income)}</div></div>
        </div>
      </section>

      {bills.length === 0 ? (
        <div className="flex flex-col items-center pt-20 text-[#666]">
          <IcEmpty size={72} strokeWidth={1.3} />
          <div className="mt-5 text-[20px]">{s.no_data}</div>
        </div>
      ) : (
        <section className="mx-6 mt-6 rounded-[14px] bg-(--app-c-surface-raised) p-5">
          <h2 className="text-[19px]">{s.category}</h2>
          <div className="mt-4 space-y-5">
            {categoryRows.map(([categoryId, value]) => {
              const category = getCategory(categoryId as Parameters<typeof getCategory>[0]);
              const percentage = totals.expense > 0 ? (value / totals.expense) * 100 : 0;
              return (
                <div key={categoryId}>
                  <div className="flex justify-between text-[15px]"><span>{s[category.labelKey]}</span><span>-¥{money(value)}</span></div>
                  <div className="mt-2 h-2 rounded-full bg-black"><div className="h-full rounded-full bg-(--app-c-expense-red)" style={{ width: `${percentage}%` }} /></div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
