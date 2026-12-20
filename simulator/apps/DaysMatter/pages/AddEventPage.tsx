import { EventComposer } from '../components/EventComposer';
import { useDaysMatterGestures } from '../hooks/useDaysMatterGestures';
import { useDaysMatterStore } from '../state';

export function AddEventPage() {
  const addEvent = useDaysMatterStore((state) => state.addEvent);
  const { back } = useDaysMatterGestures();
  return (
    <EventComposer
      mode="add"
      onSave={(input) => {
        addEvent(input);
        back();
      }}
    />
  );
}
