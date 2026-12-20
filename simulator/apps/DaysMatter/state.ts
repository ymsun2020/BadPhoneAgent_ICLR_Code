import { createAppStoreWithActions } from '../../os/createAppStore';
import * as TimeService from '../../os/TimeService';
import { DAYSMATTER_CONFIG } from './data';
import type { DayEvent, DayEventInput } from './types';

export interface DaysMatterState {
  events: DayEvent[];
}

export interface DaysMatterActions {
  addEvent: (input: DayEventInput) => string;
  updateEvent: (id: string, input: DayEventInput) => void;
  deleteEvent: (id: string) => void;
}

const initialState: DaysMatterState = {
  events: DAYSMATTER_CONFIG.events,
};

let localSequence = 0;
function nextEventId(): string {
  localSequence += 1;
  return `event_${TimeService.now()}_${localSequence}`;
}

export const useDaysMatterStore = createAppStoreWithActions<DaysMatterState, DaysMatterActions>(
  'daysmatter',
  initialState,
  (set, get) => ({
    addEvent: (input) => {
      const id = nextEventId();
      const event: DayEvent = {
        id,
        title: input.title.trim(),
        targetDate: input.targetDate,
        calendar: input.calendar,
        bookId: input.bookId,
        pinned: input.pinned,
        createdAt: TimeService.now(),
      };
      set((state) => ({ events: [event, ...state.events] }));
      return id;
    },
    updateEvent: (id, input) => {
      set((state) => ({
        events: state.events.map((event) => event.id === id ? {
          ...event,
          title: input.title.trim(),
          targetDate: input.targetDate,
          calendar: input.calendar,
          bookId: input.bookId,
          pinned: input.pinned,
        } : event),
      }));
    },
    deleteEvent: (id) => set((state) => ({ events: state.events.filter((event) => event.id !== id) })),
  }),
);
