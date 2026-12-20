import { useAppStrings } from '../../../os/useAppStrings';
import { useQianjiGestures } from '../hooks/useQianjiGestures';
import { IcBack, IcBorrowIn, IcBorrowOut, IcEye, IcMore } from '../res/icons';
import { strings } from '../res/strings';
import { stringsEn } from '../res/strings.en';
import { useQianjiStore } from '../state';
import { billTotals, signedYen } from '../utils';

export function AssetsPage() {
  const s = useAppStrings(strings, stringsEn);
  const { bindBack } = useQianjiGestures();
  const bills = useQianjiStore((state) => state.bills);
  const hideAssets = useQianjiStore((state) => state.hideAssets);
  const totals = billTotals(bills);
  const display = (value: number) => hideAssets ? '••••' : signedYen(value);

  return (
    <div className="h-full bg-black pt-10" data-status-bar-foreground="light">
      <header className="flex h-14 items-center px-3">
        <button {...bindBack<HTMLButtonElement>()} className="flex h-12 w-12 items-center justify-center" aria-label={s.detail}>
          <IcBack size={29} />
        </button>
        <div className="flex-1" />
        <IcMore size={27} className="mr-3 text-[#777]" />
      </header>

      <section className="rounded-b-[14px] bg-(--app-c-surface-raised) px-8 pb-8 pt-4 text-center">
        <div className="flex items-center justify-center gap-3 text-[#666]">{s.net_assets} <IcEye size={22} /></div>
        <div className="mt-3 text-[35px]">{display(totals.balance)}</div>
        <div className="mt-8 grid grid-cols-2">
          <div><div className="text-[#666]">{s.total_assets}</div><div className="mt-2 text-[22px]">{display(Math.max(0, totals.balance))}</div></div>
          <div><div className="text-[#666]">{s.total_liabilities}</div><div className="mt-2 text-[22px]">{s.none}</div></div>
        </div>
      </section>

      <section className="mx-3 mt-4 grid grid-cols-2 rounded-[14px] bg-(--app-c-surface-raised) py-5">
        <div className="flex items-center justify-center gap-3 border-r border-white/5">
          <IcBorrowIn size={26} className="text-[#929AA5]" />
          <div><div className="text-[#777]">{s.total_borrow_in}</div><div className="mt-1 text-[21px]">¥0.00</div></div>
        </div>
        <div className="flex items-center justify-center gap-3">
          <IcBorrowOut size={26} className="text-[#929AA5]" />
          <div><div className="text-[#777]">{s.total_borrow_out}</div><div className="mt-1 text-[21px]">¥0.00</div></div>
        </div>
      </section>
    </div>
  );
}
