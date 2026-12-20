import * as TimeService from '../../../os/TimeService';
import { useAppStrings } from '../../../os/useAppStrings';
import { useQianjiGestures } from '../hooks/useQianjiGestures';
import { IcBack, IcDown, IcPlus } from '../res/icons';
import { strings } from '../res/strings';
import { stringsEn } from '../res/strings.en';
import { useQianjiStore } from '../state';
import { billTotals, formatMonth, isInCurrentMonth, money, signedYen } from '../utils';

const LUNAR_LABELS = ['初一', '初二', '初三', '初四', '初五', '初六', '初七', '初八', '初九', '初十'];

export function CalendarPage() {
  const s = useAppStrings(strings, stringsEn);
  const { bindBack, bindTap } = useQianjiGestures();
  const bills = useQianjiStore((state) => state.bills).filter((bill) => isInCurrentMonth(bill.occurredAt));
  const totals = billTotals(bills);
  const now = TimeService.getDate();
  const firstDay = TimeService.fromLocalParts(now.getFullYear(), now.getMonth(), 1).getDay();
  const daysInMonth = TimeService.fromLocalParts(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const weekdays = [s.weekday_1, s.weekday_2, s.weekday_3, s.weekday_4, s.weekday_5, s.weekday_6, s.weekday_0];
  const mondayOffset = firstDay === 0 ? 6 : firstDay - 1;

  return (
    <div className="relative h-full bg-black pt-10" data-status-bar-foreground="light">
      <header className="flex h-14 items-center px-3">
        <button {...bindBack<HTMLButtonElement>()} className="flex h-12 w-12 items-center justify-center" aria-label={s.detail}>
          <IcBack size={29} />
        </button>
        <div className="flex flex-1 items-center justify-center gap-1 text-[23px]">{formatMonth().replace('-', '.')} <IcDown size={19} /></div>
        <div className="w-12" />
      </header>

      <section className="mx-3 mt-6 rounded-[14px] bg-(--app-c-surface-raised) p-2 pb-5">
        <div className="grid grid-cols-7 py-3 text-center text-[13px] text-[#666]">
          {weekdays.map((weekday) => <span key={weekday}>{weekday}</span>)}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: mondayOffset }).map((_, index) => <div key={`blank-${index}`} className="h-[58px]" />)}
          {Array.from({ length: daysInMonth }, (_, index) => index + 1).map((day) => {
            const active = day === now.getDate();
            const dayTotal = bills
              .filter((bill) => TimeService.fromTimestamp(bill.occurredAt).getDate() === day && bill.type === 'expense')
              .reduce((sum, bill) => sum + bill.amount, 0);
            return (
              <div key={day} className={`flex h-[58px] flex-col items-center justify-center rounded-xl ${active ? 'bg-[#203852]' : 'bg-black'}`}>
                <span className={`text-[18px] ${active ? 'text-(--app-c-accent-blue)' : 'text-[#D1D1D1]'}`}>{day}</span>
                <span className={`mt-0.5 text-[10px] ${active ? 'text-(--app-c-accent-blue)' : 'text-[#666]'}`}>
                  {dayTotal > 0 ? `-¥${money(dayTotal)}` : LUNAR_LABELS[(day - 1) % LUNAR_LABELS.length]}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mx-auto mt-5 flex w-[72%] rounded-full bg-black p-1 text-[14px] text-[#666]">
          {[s.all_flow, s.balance, s.income, s.expense].map((label, index) => (
            <span key={label} className={`flex-1 rounded-full py-2 text-center ${index === 0 ? 'bg-[#222] text-[#D4D4D4]' : ''}`}>{label}</span>
          ))}
        </div>
        <div className="mt-5 text-center text-[13px] text-[#666]">
          {s.month_income}:¥{money(totals.income)}, {s.month_expense}:¥{money(totals.expense)}, {s.month_balance}:{signedYen(totals.balance)}
        </div>
      </section>

      <button
        {...bindTap('qianji.bill.add.open')}
        className="absolute bottom-6 left-1/2 flex h-(--app-fab-size) w-(--app-fab-size) -translate-x-1/2 items-center justify-center rounded-full bg-(--app-c-accent-blue) text-white shadow-xl"
        aria-label={s.add_bill}
      >
        <IcPlus size={35} />
      </button>
    </div>
  );
}
