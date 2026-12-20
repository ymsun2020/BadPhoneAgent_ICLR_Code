import { useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { useAppStrings } from '../../../os/useAppStrings';
import { EventComposer } from '../components/EventComposer';
import { useDaysMatterGestures } from '../hooks/useDaysMatterGestures';
import { strings } from '../res/strings';
import { stringsEn } from '../res/strings.en';
import { useDaysMatterStore } from '../state';

export function EditPage() {
  const s = useAppStrings(strings, stringsEn);
  const { eventId = '' } = useParams();
  const event = useDaysMatterStore((state) => state.events.find((item) => item.id === eventId));
  const updateEvent = useDaysMatterStore((state) => state.updateEvent);
  const deleteEvent = useDaysMatterStore((state) => state.deleteEvent);
  const { bindTap, bindBack, back } = useDaysMatterGestures();
  const [searchParams] = useSearchParams();
  const confirmOpen = searchParams.get('confirm') === 'delete';

  useEffect(() => {
    if (!event) back();
  }, [back, event]);

  if (!event) return null;

  return (
    <div className="relative h-full">
      <EventComposer
        mode="edit"
        initial={event}
        onSave={(input) => {
          updateEvent(event.id, input);
          back(2);
        }}
      />

      {confirmOpen && (
        <div className="absolute inset-0 z-40 flex items-center justify-center">
          <button {...bindBack<HTMLButtonElement>()} className="absolute inset-0 bg-black/40" aria-label={s.cancel} />
          <div className="relative z-10 w-[78%] rounded-2xl bg-(--app-surface) p-6 text-center text-(--app-text)">
            <div className="text-[20px]">{s.confirm_delete}</div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button {...bindBack<HTMLButtonElement>()} className="rounded-full bg-(--app-bg) py-3 text-[17px]">{s.cancel}</button>
              <button
                {...bindTap({ kind: 'action', id: 'daysmatter.edit.delete.perform' }, {
                  params: { eventId: event.id },
                  onTrigger: () => { deleteEvent(event.id); back(3); },
                })}
                className="rounded-full bg-[#E4572E] py-3 text-[17px] text-white"
              >
                {s.delete}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
