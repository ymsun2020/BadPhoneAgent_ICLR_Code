import { useParams } from 'react-router-dom';
import { useAppStrings } from '../../../os/useAppStrings';
import monthlyCatGarden from '../assets/monthly-cat-garden.png';
import { useQianjiGestures } from '../hooks/useQianjiGestures';
import { IcNext } from '../res/icons';
import { strings } from '../res/strings';
import { stringsEn } from '../res/strings.en';
import { useQianjiStore } from '../state';
import { billTotals, formatDateTime, getCategory, money, signedYen } from '../utils';

export function BillDetailPage() {
  const s = useAppStrings(strings, stringsEn);
  const { billId = '' } = useParams();
  const bills = useQianjiStore((state) => state.bills);
  const bill = bills.find((item) => item.id === billId);
  const copyBill = useQianjiStore((state) => state.copyBill);
  const refundBill = useQianjiStore((state) => state.refundBill);
  const deleteBill = useQianjiStore((state) => state.deleteBill);
  const { bindTap, bindBack, back } = useQianjiGestures();
  const totals = billTotals(bills);

  if (!bill) {
    return (
      <div className="flex h-full items-center justify-center bg-black pt-10" data-status-bar-foreground="light">
        <button {...bindBack<HTMLButtonElement>()} className="rounded-full bg-(--app-c-surface-button) px-6 py-3">{s.detail}</button>
      </div>
    );
  }

  const category = getCategory(bill.categoryId);
  const isExpense = bill.type === 'expense';

  return (
    <div className="relative h-full overflow-hidden bg-black pt-10" data-status-bar-foreground="light">
      <button {...bindBack<HTMLButtonElement>()} className="absolute inset-0 z-10 bg-black/65" aria-label={s.detail} />
      <div className="h-[250px] bg-cover bg-center px-5 pt-24 text-white" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,.45), rgba(0,0,0,.45)), url(${monthlyCatGarden})` }}>
        <div className="text-[18px]">{s.month_expense}</div>
        <div className="mt-2 text-[34px]">¥{money(totals.expense)}</div>
        <div className="mt-5 text-[15px]">{s.month_income} ¥{money(totals.income)} &nbsp; {s.month_balance} {signedYen(totals.balance)}</div>
      </div>
      <div className="mx-3 mt-4 h-44 rounded-[14px] bg-(--app-c-surface-raised) opacity-55" />
      <div className="mx-3 mt-4 h-36 rounded-[14px] bg-(--app-c-surface-raised) opacity-55" />

      <section className="absolute inset-x-0 bottom-0 z-20 rounded-t-[18px] bg-(--app-c-surface-raised)" onClick={(event) => event.stopPropagation()}>
        <div className="flex items-center border-b border-white/5 px-3 py-3">
          <h1 className="mr-3 text-[21px] font-semibold">{s.detail}</h1>
          <div className="grid flex-1 grid-cols-4 gap-2">
            <button
              {...bindTap({ kind: 'action', id: 'qianji.detail.copy.submit' }, { params: { billId }, onTrigger: () => { copyBill(billId); back(); } })}
              className="rounded-full bg-(--app-c-surface-button) py-2.5 text-[15px]"
            >{s.copy}</button>
            <button
              {...bindTap({ kind: 'action', id: 'qianji.detail.refund.submit' }, { params: { billId }, onTrigger: () => { refundBill(billId); back(); } })}
              className="rounded-full bg-(--app-c-surface-button) py-2.5 text-[15px]"
            >{s.refund}</button>
            <button
              {...bindTap('qianji.detail.edit.open', { params: { billId } })}
              className="rounded-full bg-(--app-c-surface-button) py-2.5 text-[15px]"
            >{s.modify}</button>
            <button
              {...bindTap({ kind: 'action', id: 'qianji.detail.delete.perform' }, { params: { billId }, onTrigger: () => { deleteBill(billId); back(); } })}
              className="rounded-full bg-(--app-c-surface-button) py-2.5 text-[15px] text-(--app-c-expense-red)"
            >{s.delete}</button>
          </div>
        </div>
        <div className="flex items-center justify-between border-b border-white/5 px-5 py-5 text-[18px]">
          <span>{s.amount}</span>
          <span className={isExpense ? 'text-(--app-c-expense-red)' : 'text-(--app-c-income-green)'}>
            {isExpense ? '-' : '+'}¥{money(bill.amount)}
          </span>
        </div>
        <div className="flex items-center justify-between border-b border-white/5 px-5 py-5 text-[18px]">
          <span>{s.category}</span>
          <span className="flex items-center gap-2 text-[#C5C5C5]">{s[category.labelKey]} <IcNext size={20} className="text-[#666]" /></span>
        </div>
        <div className="flex items-center justify-between px-5 py-5 text-[18px]">
          <span>{s.time}</span>
          <div className="text-right text-[#C5C5C5]">
            <div>{formatDateTime(bill.occurredAt)}</div>
            <div className="mt-1 text-[12px] text-[#666]">{s.recorded_at}{formatDateTime(bill.createdAt)}</div>
          </div>
        </div>
      </section>
    </div>
  );
}
