import { useAppStrings } from '../../../os/useAppStrings';
import { useQianjiGestures } from '../hooks/useQianjiGestures';
import { IcBack, IcNext } from '../res/icons';
import { strings } from '../res/strings';
import { stringsEn } from '../res/strings.en';
import { useQianjiStore } from '../state';

export function SettingsPage() {
  const s = useAppStrings(strings, stringsEn);
  const { bindBack, bindTap } = useQianjiGestures();
  const hideAssets = useQianjiStore((state) => state.hideAssets);
  const toggleHideAssets = useQianjiStore((state) => state.toggleHideAssets);

  return (
    <div className="h-full bg-black pt-10" data-status-bar-foreground="light">
      <header className="flex h-14 items-center px-3">
        <button {...bindBack<HTMLButtonElement>()} className="flex h-12 w-12 items-center justify-center" aria-label={s.detail}>
          <IcBack size={29} />
        </button>
        <h1 className="flex-1 text-center text-[21px]">{s.settings_title}</h1>
        <div className="w-12" />
      </header>

      <section className="mx-3 mt-5 overflow-hidden rounded-[14px] bg-(--app-c-surface-raised)">
        <button
          {...bindTap({ kind: 'action', id: 'qianji.settings.assets.toggle' }, { params: { to: !hideAssets }, onTrigger: toggleHideAssets })}
          className="flex w-full items-center justify-between border-b border-white/5 px-5 py-5 text-left text-[17px]"
        >
          <span>{s.hide_assets}</span>
          <span className={`relative h-7 w-12 rounded-full ${hideAssets ? 'bg-(--app-c-accent-blue)' : 'bg-[#3A3A3A]'}`}>
            <span className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-transform ${hideAssets ? 'translate-x-6' : 'translate-x-1'}`} />
          </span>
        </button>
        <div className="flex items-center justify-between px-5 py-5 text-[17px]">
          <span>{s.dark_theme}</span>
          <span className="flex items-center gap-2 text-[#777]">{s.enabled} <IcNext size={20} /></span>
        </div>
      </section>
      <p className="mx-8 mt-8 text-center text-[13px] leading-6 text-[#5F5F5F]">{s.replica_note}</p>
    </div>
  );
}
