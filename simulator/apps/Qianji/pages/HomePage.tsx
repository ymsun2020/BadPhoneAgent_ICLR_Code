import { useSearchParams } from 'react-router-dom';
import * as TimeService from '../../../os/TimeService';
import { useAppStrings } from '../../../os/useAppStrings';
import monthlyCatGarden from '../assets/monthly-cat-garden.png';
import { getCategory, billTotals, formatMonth, isInCurrentMonth, money, recentSevenDays, signedYen } from '../utils';
import { useQianjiGestures } from '../hooks/useQianjiGestures';
import {
  IcAssets,
  IcCalendar,
  IcDown,
  IcLedger,
  IcMenu,
  IcMore,
  IcPlus,
  IcSearch,
  IcSettings,
  IcStatistics,
  IcUser,
} from '../res/icons';
import { strings } from '../res/strings';
import { stringsEn } from '../res/strings.en';
import { useQianjiStore } from '../state';

export function HomePage() {
  const s = useAppStrings(strings, stringsEn);
  const bills = useQianjiStore((state) => state.bills);
  const budget = useQianjiStore((state) => state.budget);
  const { bindTap, bindBack } = useQianjiGestures();
  const [searchParams] = useSearchParams();
  const drawerOpen = searchParams.get('drawer') === 'open';
  const currentBills = bills.filter((bill) => isInCurrentMonth(bill.occurredAt));
  const totals = billTotals(currentBills);
  const week = recentSevenDays(currentBills);
  const weekMax = Math.max(1, ...week.map((item) => item.total));
  const now = TimeService.getDate();

  return (
    <div className="relative h-full overflow-hidden bg-black" data-status-bar-foreground="light">
      <div
        className="h-full overflow-y-auto pb-28"
        data-scroll-container="main"
        data-scroll-direction="vertical"
      >
        <section
          className={`relative ${currentBills.length > 0 ? 'h-[244px] bg-cover bg-center' : 'h-[96px] bg-black'}`}
          style={currentBills.length > 0 ? { backgroundImage: `linear-gradient(var(--app-c-hero-overlay), var(--app-c-hero-overlay)), url(${monthlyCatGarden})` } : undefined}
        >
          <div className="absolute inset-x-0 top-0 flex h-[96px] items-end px-3 pb-2 pt-10">
            <button {...bindTap('qianji.home.drawer.open')} className="flex h-12 w-12 items-center justify-center" aria-label={s.menu}>
              <IcMenu size={28} />
            </button>
            <div className="flex flex-1 items-center justify-center gap-1 text-[22px] tracking-wide">
              {formatMonth()} <IcDown size={20} />
            </div>
            <button {...bindTap('qianji.home.calendar.open')} className="flex h-12 w-12 items-center justify-center" aria-label={s.calendar}>
              <IcCalendar size={27} />
            </button>
            <button {...bindTap('qianji.home.statistics.open')} className="flex h-12 w-12 items-center justify-center" aria-label={s.statistics}>
              <IcStatistics size={27} />
            </button>
            <button {...bindTap('qianji.home.assets.open')} className="flex h-12 w-12 items-center justify-center" aria-label={s.assets}>
              <IcAssets size={27} />
            </button>
          </div>

          {currentBills.length > 0 && (
            <div className="absolute inset-x-0 bottom-0 px-5 pb-5 text-white drop-shadow-md">
              <div className="text-[18px]">{s.month_expense}</div>
              <div className="mt-1 text-[35px] leading-none">¥{money(totals.expense)}</div>
              <div className="mt-5 flex gap-7 text-[16px]">
                <span>{s.month_income} ¥{money(totals.income)}</span>
                <span>{s.month_balance} {signedYen(totals.balance)}</span>
              </div>
            </div>
          )}
        </section>

        {currentBills.length === 0 ? (
          <section className="flex min-h-[610px] flex-col items-center justify-center px-8 pb-24 text-center">
            <div className="relative mb-8 h-44 w-64">
              <div className="absolute bottom-0 left-3 h-24 w-44 rounded-[50%] bg-[#D8DFEA] opacity-95" />
              <div className="absolute bottom-4 right-2 h-16 w-28 rounded-[50%] bg-[#C7D0DE]" />
              <div className="absolute bottom-11 left-[92px] text-[50px]">🐻‍❄️</div>
              <div className="absolute right-7 top-3 h-20 w-16 rotate-12 rounded-[50%] border-l-2 border-[#8B96A8]" />
            </div>
            <div className="text-[20px] font-semibold text-[#C9C9C9]">{s.empty_title}</div>
            <div className="mt-3 max-w-[310px] text-[14px] leading-7 text-[#5E5E5E]">{s.empty_desc}</div>
          </section>
        ) : (
          <section className="space-y-4 px-3 py-4">
            <article className="rounded-(--app-card-radius) bg-(--app-c-surface-raised) p-4">
              <div className="flex items-center justify-between">
                <h2 className="text-[18px] font-semibold">{s.budget}</h2>
                <IcMore size={22} className="text-[#676767]" />
              </div>
              <div className="mt-4 h-2 rounded-full bg-[#14271F]" />
              <div className="mt-4 flex justify-between text-[13px] text-[#666]">
                <span>{s.budget_left}: {budget === null ? '--' : `¥${money(Math.max(0, budget - totals.expense))}`}</span>
                <span>{budget === null ? s.budget_unset : `¥${money(budget)}`}</span>
              </div>
            </article>

            <article className="rounded-(--app-card-radius) bg-(--app-c-surface-raised) p-4">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-[18px] font-semibold">{s.recent_expense}</h2>
                  <div className="mt-1 text-[13px] text-[#666]">{s.total}: {money(week.reduce((sum, item) => sum + item.total, 0))}</div>
                </div>
                <IcMore size={22} className="text-[#676767]" />
              </div>
              <div className="mt-5 grid h-44 grid-cols-7 items-end gap-2">
                {week.map((item) => (
                  <div key={item.day.getTime()} className="flex h-full flex-col items-center justify-end gap-2">
                    <div className="text-[11px] text-(--app-c-expense-red)">{item.total > 0 ? money(item.total) : ''}</div>
                    <div className="w-3 rounded-full bg-(--app-c-expense-red)" style={{ height: `${Math.max(item.total > 0 ? 18 : 2, (item.total / weekMax) * 104)}px` }} />
                    <span className="text-[11px] text-[#666]">周{s[`weekday_${item.day.getDay()}` as keyof typeof s]}</span>
                  </div>
                ))}
              </div>
            </article>

            <article className="overflow-hidden rounded-(--app-card-radius) bg-(--app-c-surface-raised)">
              <div className="flex items-center justify-between border-b border-white/5 px-4 py-3 text-[17px]">
                <span>{String(now.getMonth() + 1).padStart(2, '0')}.{String(now.getDate()).padStart(2, '0')} {s.today}</span>
                <span>{s.expense_short}:¥{money(totals.expense)}</span>
              </div>
              {currentBills
                .slice()
                .sort((left, right) => right.occurredAt - left.occurredAt)
                .map((bill) => {
                  const category = getCategory(bill.categoryId);
                  const isExpense = bill.type === 'expense';
                  return (
                    <button
                      key={bill.id}
                      {...bindTap('qianji.home.bill.open', { params: { billId: bill.id } })}
                      className="flex w-full items-center gap-3 border-b border-white/5 px-4 py-4 text-left last:border-0"
                    >
                      <span className={`h-2 w-2 rounded-full ${isExpense ? 'bg-(--app-c-expense-red)' : 'bg-(--app-c-income-green)'}`} />
                      <span className="flex-1 text-[17px]">{s[category.labelKey]}</span>
                      <span className={`text-[19px] ${isExpense ? 'text-(--app-c-expense-red)' : 'text-(--app-c-income-green)'}`}>
                        {isExpense ? '-' : '+'}¥{money(bill.amount)}
                      </span>
                    </button>
                  );
                })}
            </article>
          </section>
        )}
      </div>

      <button
        {...bindTap('qianji.bill.add.open')}
        className="absolute bottom-6 left-1/2 z-10 flex h-(--app-fab-size) w-(--app-fab-size) -translate-x-1/2 items-center justify-center rounded-full bg-(--app-c-accent-blue) text-white shadow-xl"
        aria-label={s.add_bill}
      >
        <IcPlus size={35} />
      </button>

      {drawerOpen && (
        <div className="absolute inset-0 z-30 flex">
          <aside className="relative h-full w-[84%] bg-[#191919] px-5 pt-10 shadow-2xl">
            <button {...bindBack<HTMLButtonElement>()} className="absolute right-4 top-12 flex h-11 w-11 items-center justify-center" aria-label={s.menu}>
              <IcMenu size={28} />
            </button>
            <div className="mt-10 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#E6EDF5] to-[#AFC0D0] text-[#758493]">
              <IcUser size={34} />
            </div>
            <div className="mt-5 text-[23px] font-semibold">{s.drawer_user} <span className="rounded bg-[#D6D6D6] px-1 text-[13px] text-black">VIP</span></div>
            <div className="mt-1 text-[14px] text-[#626262]">{s.drawer_days}</div>

            <div className="mt-11 space-y-2">
              <button {...bindBack<HTMLButtonElement>()} className="flex w-full items-center gap-5 rounded-xl px-2 py-4 text-left">
                <IcLedger size={25} className="text-[#929AA5]" />
                <span className="flex-1 text-[20px]">{s.my_ledger}</span>
                <span className="text-[13px] text-[#666]">{s.default_ledger}</span>
              </button>
              <button {...bindTap('qianji.drawer.search.open')} className="flex w-full items-center gap-5 rounded-xl px-2 py-4 text-left">
                <IcSearch size={25} className="text-[#929AA5]" />
                <span className="text-[20px]">{s.search_bills}</span>
              </button>
              <button {...bindTap('qianji.drawer.settings.open')} className="flex w-full items-center gap-5 rounded-xl px-2 py-4 text-left">
                <IcSettings size={25} className="text-[#929AA5]" />
                <span className="text-[20px]">{s.settings_about}</span>
              </button>
            </div>
          </aside>
          <button {...bindBack<HTMLButtonElement>()} className="flex-1 bg-(--app-c-drawer-overlay)" aria-label={s.detail} />
        </div>
      )}
    </div>
  );
}
