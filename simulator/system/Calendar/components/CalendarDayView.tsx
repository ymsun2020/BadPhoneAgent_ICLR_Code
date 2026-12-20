import React from 'react';
import { getLunarFullInfo } from '../utils/calendarUtils';
import { AgendaEventItem } from './AgendaEventItem';
import { useCalendarStore } from '../state';
import { getDeskTheme } from '../data/deskThemes';
import { useLocale } from '@/os/locale';

interface CalendarDayViewProps {
    date: Date;
    agendaItems?: Array<{
        title: string;
        subtitle?: string;
        isHoliday?: boolean;
        daysLeft?: string;
        onClick?: () => void;
    }>;
}

const WEEKDAY = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];

export const CalendarDayView: React.FC<CalendarDayViewProps> = ({ date, agendaItems = [] }) => {
    const lunar = getLunarFullInfo(date);
    const themeId = useCalendarStore(state => state.settings.deskTheme);
    const theme = getDeskTheme(themeId);
    const en = useLocale() === 'en';

    return (
        <div className="flex flex-col h-full overflow-y-auto bg-app-surface dark:bg-black">
            {/* ===== Scenic date card ===== */}
            <div data-calendar-day-theme={theme.id} className="mx-4 mt-1 rounded-3xl overflow-hidden relative" style={{ minHeight: '460px', color: theme.foreground }}>
                {/* Gradient background simulating mountain sunset */}
                <div
                    className="absolute inset-0"
                    style={{
                        background: theme.background,
                    }}
                />
                {/* Bottom dark gradient for water reflection */}
                {theme.id !== 'paper' && <div className="absolute bottom-0 left-0 right-0 h-2/5 bg-gradient-to-t from-[#2a3848]/70 to-transparent" />}

                {/* Content overlay */}
                <div className="relative z-10 flex flex-col h-full p-6" style={{ minHeight: '460px', color: theme.foreground }}>
                    {/* Top row */}
                    <div className="flex justify-between items-start flex-1">
                        <div className="flex flex-col">
                            <span className="text-base opacity-80 tracking-widest">
                                {date.getFullYear()} / {date.getMonth() + 1}
                            </span>
                            <span className="text-[96px] font-extralight leading-none mt-1">
                                {date.getDate()}
                            </span>
                        </div>
                        <div className="flex flex-col items-end text-right mt-8">
                            <span className="text-base opacity-90">{WEEKDAY[date.getDay()]}</span>
                            <span className="text-base opacity-90 mt-0.5">{lunar.title}</span>
                            <span className="text-sm opacity-70 mt-0.5">
                                {lunar.subtitle}
                            </span>
                        </div>
                    </div>

                    {/* Caption at bottom */}
                    <span className="text-sm opacity-60 mt-auto">{en ? theme.nameEn : theme.name}</span>
                </div>
            </div>

            {/* ===== Agenda items ===== */}
            <div className="px-4 py-4 flex flex-col gap-3">
                {agendaItems.map((item, idx) => (
                    <AgendaEventItem
                        key={idx}
                        title={item.title}
                        subtitle={item.subtitle}
                        daysLeft={item.daysLeft}
                        isHoliday={item.isHoliday}
                        onClick={item.onClick}
                    />
                ))}
            </div>
        </div>
    );
};
