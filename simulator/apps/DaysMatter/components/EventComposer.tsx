import { useState } from 'react';
import * as TimeService from '../../../os/TimeService';
import { useAppStrings } from '../../../os/useAppStrings';
import { DAYSMATTER_BOOKS } from '../constants';
import { useDaysMatterGestures } from '../hooks/useDaysMatterGestures';
import { IcArchive, IcBack, IcDelete, IcHide } from '../res/icons';
import { strings } from '../res/strings';
import { stringsEn } from '../res/strings.en';
import { formatDate, todayStart, weekdayKey } from '../utils';
import type { BookId, CalendarType, DayEvent, DayEventInput } from '../types';

interface EventComposerProps {
  mode: 'add' | 'edit';
  initial?: DayEvent;
  onSave: (input: DayEventInput) => void;
}

export function EventComposer({ mode, initial, onSave }: EventComposerProps) {
  const s = useAppStrings(strings, stringsEn);
  const { bindTap, bindBack } = useDaysMatterGestures();
  const [title, setTitle] = useState(initial?.title ?? '');
  const [targetDate, setTargetDate] = useState<number>(initial?.targetDate ?? todayStart());
  const [calendar, setCalendar] = useState<CalendarType>(initial?.calendar ?? 'solar');
  const [bookId, setBookId] = useState<BookId>(initial?.bookId ?? 'life');
  const [pinned, setPinned] = useState<boolean>(initial?.pinned ?? false);

  const d = TimeService.fromTimestamp(targetDate);

  const adjustDate = (field: 'year' | 'month' | 'day', delta: number): string => {
    const cur = TimeService.fromTimestamp(targetDate);
    const next = TimeService.fromLocalParts(
      cur.getFullYear() + (field === 'year' ? delta : 0),
      cur.getMonth() + (field === 'month' ? delta : 0),
      cur.getDate() + (field === 'day' ? delta : 0),
    );
    const ts = next.getTime();
    setTargetDate(ts);
    return formatDate(ts);
  };

  const submit = () => {
    if (!title.trim()) return;
    onSave({ title, targetDate, calendar, bookId, pinned });
  };

  const eventId = initial?.id ?? '';

  return (
    <div className="flex h-full flex-col bg-(--app-bg)" data-status-bar-foreground="light">
      {/* 蓝色顶栏 */}
      <header className="flex shrink-0 items-center bg-(--app-c-topbar) px-2 pt-10 pb-3 text-white">
        <button {...bindBack<HTMLButtonElement>()} className="flex h-11 w-11 items-center justify-center" aria-label={s.menu}>
          <IcBack size={28} />
        </button>
        <h1 className="flex-1 pl-2 text-[22px]">{mode === 'edit' ? s.edit_title : s.add_title}</h1>
        <button
          {...(mode === 'edit'
            ? bindTap({ kind: 'action', id: 'daysmatter.edit.event.submit' }, { params: { eventId }, onTrigger: submit })
            : bindTap({ kind: 'action', id: 'daysmatter.add.event.submit' }, { onTrigger: submit }))}
          className="px-3 text-[19px]"
        >
          {s.save}
        </button>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto" data-scroll-container="main" data-scroll-direction="vertical">
        {/* 事件名 */}
        <div className="flex items-center gap-4 border-b border-(--app-border) bg-(--app-surface) px-5 py-5">
          <span className="text-[22px]">📋</span>
          <input
            {...(mode === 'edit'
              ? bindTap({ kind: 'action', id: 'daysmatter.edit.title.input' }, { params: { value: title }, onTrigger: () => {} })
              : bindTap({ kind: 'action', id: 'daysmatter.add.title.input' }, { params: { value: title }, onTrigger: () => {} }))}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder={s.title_placeholder}
            className="min-w-0 flex-1 bg-transparent text-[19px] text-(--app-text) outline-none placeholder:text-(--app-text-muted)"
          />
        </div>

        {/* 目标日 */}
        <div className="border-b border-(--app-border) bg-(--app-surface) px-5 py-4">
          <div className="flex items-center gap-2">
            <span className="text-[18px] font-semibold">{s.target_date}</span>
            <span className="text-[12px] text-(--app-text-muted)">{s.target_date_hint}</span>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <div className="text-[24px] text-(--app-primary)">
              {formatDate(targetDate)} {s[weekdayKey(targetDate)]}
            </div>
            <div className="flex overflow-hidden rounded-lg border border-(--app-border) text-[15px]">
              {(['solar', 'lunar'] as const).map((cal) => (
                <button
                  key={cal}
                  {...(mode === 'edit'
                    ? bindTap({ kind: 'action', id: 'daysmatter.edit.calendar.toggle' }, { params: { to: cal }, onTrigger: () => setCalendar(cal) })
                    : bindTap({ kind: 'action', id: 'daysmatter.add.calendar.toggle' }, { params: { to: cal }, onTrigger: () => setCalendar(cal) }))}
                  className={`px-4 py-2 ${calendar === cal ? 'bg-(--app-primary) text-white' : 'text-(--app-text-muted)'}`}
                >
                  {cal === 'solar' ? s.solar : s.lunar}
                </button>
              ))}
            </div>
          </div>
          {/* 年/月/日 stepper */}
          <div className="mt-4 grid grid-cols-3 gap-3">
            {([
              { field: 'year' as const, value: d.getFullYear() },
              { field: 'month' as const, value: d.getMonth() + 1 },
              { field: 'day' as const, value: d.getDate() },
            ]).map(({ field, value }) => (
              <div key={field} className="flex items-center justify-between rounded-lg bg-(--app-bg) px-2 py-2">
                <button
                  {...(mode === 'edit'
                    ? bindTap({ kind: 'action', id: 'daysmatter.edit.date.pick' }, { onTrigger: () => adjustDate(field, -1) })
                    : bindTap({ kind: 'action', id: 'daysmatter.add.date.pick' }, { onTrigger: () => adjustDate(field, -1) }))}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-(--app-surface) text-[20px] text-(--app-primary)"
                  aria-label={`${field}-`}
                >−</button>
                <span className="text-[18px] tabular-nums">{value}</span>
                <button
                  {...(mode === 'edit'
                    ? bindTap({ kind: 'action', id: 'daysmatter.edit.date.pick' }, { onTrigger: () => adjustDate(field, 1) })
                    : bindTap({ kind: 'action', id: 'daysmatter.add.date.pick' }, { onTrigger: () => adjustDate(field, 1) }))}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-(--app-surface) text-[20px] text-(--app-primary)"
                  aria-label={`${field}+`}
                >＋</button>
              </div>
            ))}
          </div>
        </div>

        {/* 倒数本 */}
        <div className="border-b border-(--app-border) bg-(--app-surface) px-5 py-4">
          <div className="text-[18px] font-semibold">{s.book}</div>
          <div className="mt-3 flex flex-wrap gap-2">
            {DAYSMATTER_BOOKS.map((book) => (
              <button
                key={book.id}
                {...(mode === 'edit'
                  ? bindTap({ kind: 'action', id: 'daysmatter.edit.book.pick' }, { params: { bookId: book.id }, onTrigger: () => setBookId(book.id) })
                  : bindTap({ kind: 'action', id: 'daysmatter.add.book.pick' }, { params: { bookId: book.id }, onTrigger: () => setBookId(book.id) }))}
                className={`rounded-full px-4 py-2 text-[15px] ${bookId === book.id ? 'bg-(--app-primary) text-white' : 'bg-(--app-bg) text-(--app-text-muted)'}`}
              >
                {book.emoji} {s[book.labelKey as keyof typeof s]}
              </button>
            ))}
          </div>
        </div>

        {/* 置顶 */}
        <div className="flex items-center justify-between border-b border-(--app-border) bg-(--app-surface) px-5 py-4">
          <span className="text-[18px]">{s.pin_top}</span>
          <button
            {...(mode === 'edit'
              ? bindTap({ kind: 'action', id: 'daysmatter.edit.pin.toggle' }, { params: { to: String(!pinned) }, onTrigger: () => setPinned((v) => !v) })
              : bindTap({ kind: 'action', id: 'daysmatter.add.pin.toggle' }, { params: { to: String(!pinned) }, onTrigger: () => setPinned((v) => !v) }))}
            className={`flex h-7 w-12 items-center rounded-full px-0.5 transition-colors ${pinned ? 'justify-end bg-(--app-primary)' : 'justify-start bg-[#CFCFCF]'}`}
            aria-label={s.pin_top}
          >
            <span className="h-6 w-6 rounded-full bg-white shadow" />
          </button>
        </div>

        {/* 进阶设置提示（静态，未实现不打标） */}
        <div className="bg-(--app-surface) px-5 py-4">
          <div className="text-[18px] font-semibold text-(--app-primary)">{s.advanced}</div>
          <div className="mt-1 text-[13px] text-(--app-text-muted)">{s.advanced_hint}</div>
        </div>

        {/* 底部保存 */}
        <div className="px-4 py-5">
          <button
            {...(mode === 'edit'
              ? bindTap({ kind: 'action', id: 'daysmatter.edit.event.submit' }, { params: { eventId }, onTrigger: submit })
              : bindTap({ kind: 'action', id: 'daysmatter.add.event.submit' }, { onTrigger: submit }))}
            className="w-full rounded-full bg-(--app-primary) py-4 text-center text-[20px] text-white shadow"
          >
            {s.save}
          </button>

          {mode === 'edit' && (
            <div className="mt-4 grid grid-cols-3 gap-3">
              <div className="flex items-center justify-center gap-2 rounded-full bg-(--app-surface) py-3 text-[15px] text-(--app-text-muted)">
                <IcArchive size={18} /> {s.archive}
              </div>
              <div className="flex items-center justify-center gap-2 rounded-full bg-(--app-surface) py-3 text-[15px] text-(--app-text-muted)">
                <IcHide size={18} /> {s.hide}
              </div>
              <button
                {...bindTap('daysmatter.edit.delete.confirm.open', { params: { eventId } })}
                className="flex items-center justify-center gap-2 rounded-full bg-(--app-surface) py-3 text-[15px] text-[#E4572E]"
              >
                <IcDelete size={18} /> {s.delete}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
