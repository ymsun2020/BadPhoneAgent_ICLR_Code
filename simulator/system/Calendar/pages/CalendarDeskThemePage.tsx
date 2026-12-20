import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { MaskIcon } from '../components/MaskIcon';
import { strings } from '../res/strings';
import { stringsEn } from '../res/strings.en';
import { useAppStrings } from '@/os/useAppStrings';
import { useLocale } from '@/os/locale';
import { useCalendarGestures } from '../hooks/useCalendarGestures';
import { useCalendarStore, selectSelectedDate } from '../state';
import { DESK_THEMES, getDeskTheme, type DeskThemeId } from '../data/deskThemes';

export const CalendarDeskThemePage: React.FC = () => {
  const { bindBack, back } = useCalendarGestures();
  const s = useAppStrings(strings, stringsEn);
  const en = useLocale() === 'en';
  const saved = useCalendarStore(state => state.settings.deskTheme);
  const updateSettings = useCalendarStore(state => state.updateSettings);
  const date = useCalendarStore(selectSelectedDate);
  const [selected, setSelected] = useState<DeskThemeId>(getDeskTheme(saved).id);
  const theme = getDeskTheme(selected);

  return (
    <div className="flex flex-col h-full bg-app-surface dark:bg-black text-black dark:text-white pt-10">
      <header className="flex items-center px-4 py-3 shrink-0">
        <button {...bindBack()} aria-label={en ? 'Back' : '返回'} className="w-10 h-10 rounded-full flex items-center justify-center active:bg-black/5 dark:active:bg-white/5">
          <MaskIcon src="/@app-assets/Calendar/icons/miuix_action_icon_back_light.svg" size={22} />
        </button>
        <h1 className="ml-2 text-[17px] font-medium">{s.desk_theme}</h1>
      </header>
      <main className="flex-1 overflow-y-auto px-5 pb-6" data-scroll-container="main" data-scroll-direction="vertical">
        <div data-calendar-theme-preview={theme.id} className="rounded-3xl p-6 flex flex-col justify-between" style={{ minHeight: 280, background: theme.background, color: theme.foreground }}>
          <div><p className="text-sm opacity-80">{date.getFullYear()} / {date.getMonth() + 1}</p><p className="text-[76px] font-extralight leading-tight">{date.getDate()}</p></div>
          <p className="text-sm">{en ? theme.nameEn : theme.name}</p>
        </div>
        <div className="grid grid-cols-2 gap-4 mt-6" role="radiogroup" aria-label={s.desk_theme}>
          {DESK_THEMES.map(item => <button type="button" key={item.id} role="radio" aria-checked={selected === item.id} aria-label={en ? item.nameEn : item.name} onClick={() => setSelected(item.id)} className="rounded-2xl p-3 text-left" style={{ border: selected === item.id ? '2px solid #2f74ff' : '2px solid transparent', background: '#f5f5f5', color: '#222' }}>
            <span className="rounded-xl flex items-end justify-between p-3 mb-2" style={{ height: 85, background: item.background, color: item.foreground }}><span className="text-[34px] font-light">{date.getDate()}</span>{selected === item.id && <Check size={22} />}</span>
            <span className="text-sm">{en ? item.nameEn : item.name}</span>
          </button>)}
        </div>
      </main>
      <footer className="px-5 pt-2 pb-6 shrink-0"><button className="w-full rounded-full bg-blue-500 text-white py-3 text-base" onClick={() => { updateSettings({ deskTheme: selected }); back(); }}>{en ? 'Apply' : '应用'}</button></footer>
    </div>
  );
};
