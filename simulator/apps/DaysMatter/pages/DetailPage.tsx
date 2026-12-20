import { useParams } from 'react-router-dom';
import { useAppStrings } from '../../../os/useAppStrings';
import { useDaysMatterGestures } from '../hooks/useDaysMatterGestures';
import { IcBack, IcBigDay, IcEdit, IcSaveImage, IcShare } from '../res/icons';
import { strings } from '../res/strings';
import { stringsEn } from '../res/strings.en';
import { useDaysMatterStore } from '../state';
import { dayCount, formatDate, weekdayKey } from '../utils';

export function DetailPage() {
  const s = useAppStrings(strings, stringsEn);
  const { eventId = '' } = useParams();
  const event = useDaysMatterStore((state) => state.events.find((item) => item.id === eventId));
  const { bindTap, bindBack } = useDaysMatterGestures();

  if (!event) {
    return (
      <div className="flex h-full items-center justify-center bg-(--app-c-detail-bg) pt-10" data-status-bar-foreground="light">
        <button {...bindBack<HTMLButtonElement>()} className="rounded-full bg-white/80 px-6 py-3 text-[17px]">{s.menu}</button>
      </div>
    );
  }

  const { days, direction } = dayCount(event.targetDate);
  const suffix = direction === 'today' ? s.days_today : direction === 'past' ? s.days_past : s.days_future;

  return (
    <div
      className="flex h-full flex-col pt-10 text-white"
      data-status-bar-foreground="light"
      style={{ background: 'repeating-linear-gradient(105deg, #C79A63 0px, #C79A63 22px, #C0925A 22px, #C0925A 26px)' }}
    >
      {/* 顶栏 */}
      <header className="flex shrink-0 items-center px-3 pb-3">
        <button {...bindBack<HTMLButtonElement>()} className="flex h-11 w-11 items-center justify-center" aria-label={s.menu}>
          <IcBack size={28} />
        </button>
        <h1 className="flex-1 pl-1 text-[21px] font-semibold drop-shadow">{s.title_bar}</h1>
        <button {...bindTap('daysmatter.detail.edit.open', { params: { eventId: event.id } })} className="flex h-11 w-11 items-center justify-center" aria-label={s.edit}>
          <IcEdit size={24} />
        </button>
      </header>

      {/* 大卡片 */}
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-8">
        <div className="w-full overflow-hidden rounded-2xl bg-(--app-surface) shadow-2xl">
          <div className={`px-4 py-4 text-center text-[24px] text-white ${event.pinned ? 'bg-(--app-c-card-title-bar-pinned)' : 'bg-(--app-c-card-title-bar)'}`}>
            {event.title}{suffix}
          </div>
          <div className="px-6 pb-6 pt-8">
            <div className="text-center text-[96px] leading-none text-(--app-c-day-number)">{days}</div>
            <div className="mt-6 border-t border-dashed border-(--app-border) pt-4 text-center text-[16px] text-(--app-c-date-text)">
              {s.target_label}: {formatDate(event.targetDate)} {s[weekdayKey(event.targetDate)]}
            </div>
          </div>
        </div>
      </div>

      {/* 底部动作条（静态展示，未实现功能不打标） */}
      <div className="flex shrink-0 items-center justify-center gap-3 px-6 pb-8 text-[14px]">
        <span className="flex items-center gap-1 rounded-full bg-(--app-c-card-title-bar) px-4 py-2"><IcShare size={16} /> {s.share}</span>
        <span className="flex items-center gap-1 rounded-full bg-(--app-c-card-title-bar) px-4 py-2"><IcSaveImage size={16} /> {s.save_image}</span>
        <span className="flex items-center gap-1 rounded-full bg-(--app-c-card-title-bar) px-4 py-2"><IcBigDay size={16} /> {s.big_day}</span>
      </div>
    </div>
  );
}
