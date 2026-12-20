import { useAppStrings } from '../../../os/useAppStrings';
import { useDaysMatterGestures } from '../hooks/useDaysMatterGestures';
import { IcGrid, IcMenu, IcPlus, IcTabCalendar, IcTabDiscover, IcTabMe, IcTabMore, IcTabStar } from '../res/icons';
import { strings } from '../res/strings';
import { stringsEn } from '../res/strings.en';
import { useDaysMatterStore } from '../state';
import { dayCount, formatDate, sortEvents, weekdayKey } from '../utils';

export function HomePage() {
  const s = useAppStrings(strings, stringsEn);
  const events = useDaysMatterStore((state) => state.events);
  const { bindTap } = useDaysMatterGestures();
  const ordered = sortEvents(events);

  const suffix = (direction: 'past' | 'future' | 'today') =>
    direction === 'today' ? s.days_today : direction === 'past' ? s.days_past : s.days_future;

  return (
    <div className="flex h-full flex-col bg-(--app-bg)" data-status-bar-foreground="light">
      {/* 蓝色顶栏 */}
      <header className="flex shrink-0 items-center bg-(--app-c-topbar) px-3 pt-10 pb-3 text-white">
        <div className="flex h-11 w-11 items-center justify-center"><IcMenu size={28} /></div>
        <h1 className="flex-1 pl-1 text-[22px]">{s.title_bar}</h1>
        <div className="flex h-11 w-11 items-center justify-center"><IcGrid size={24} /></div>
        <button {...bindTap('daysmatter.event.add.open')} className="flex h-11 w-11 items-center justify-center" aria-label={s.add_event}>
          <IcPlus size={28} />
        </button>
      </header>

      {/* 卡片网格 */}
      <div className="min-h-0 flex-1 overflow-y-auto p-3" data-scroll-container="main" data-scroll-direction="vertical">
        {ordered.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center px-8 text-center">
            <div className="text-[20px] text-(--app-text)">{s.empty_title}</div>
            <div className="mt-3 text-[14px] leading-7 text-(--app-text-muted)">{s.empty_desc}</div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {ordered.map((event) => {
              const { days, direction } = dayCount(event.targetDate);
              return (
                <button
                  key={event.id}
                  {...bindTap('daysmatter.home.event.open', { params: { eventId: event.id } })}
                  className="overflow-hidden rounded-(--app-card-radius) bg-(--app-surface) text-left shadow-sm"
                >
                  <div className={`truncate px-3 py-3 text-center text-[17px] text-white ${event.pinned ? 'bg-(--app-c-card-title-bar-pinned)' : 'bg-(--app-c-card-title-bar)'}`}>
                    {event.title}{suffix(direction)}
                  </div>
                  <div className="px-3 pb-3 pt-4">
                    <div className="text-center text-[52px] leading-none text-(--app-c-day-number)">{days}</div>
                    <div className="mt-4 border-t border-dashed border-(--app-border) pt-2 text-center text-[13px] text-(--app-c-date-text)">
                      {formatDate(event.targetDate)} {s[weekdayKey(event.targetDate)]}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* 底部 tab（静态展示，未实现的目标页不打标） */}
      <nav className="flex shrink-0 items-center justify-around border-t border-(--app-border) bg-(--app-surface) py-2 text-(--app-text-muted)">
        <div className="flex flex-col items-center text-(--app-primary)"><IcTabCalendar size={24} /></div>
        <div className="flex flex-col items-center"><IcTabStar size={24} /></div>
        <div className="flex flex-col items-center"><IcTabDiscover size={24} /></div>
        <div className="flex flex-col items-center"><IcTabMe size={24} /></div>
        <div className="flex flex-col items-center"><IcTabMore size={24} /></div>
      </nav>
    </div>
  );
}
