import { useEffect, useState } from 'react';
import { useBackWithFallback } from '@/os/hooks/useBackWithFallback';
import BackDispatcher from '@/os/BackDispatcher';
import { ImageAttachmentGallery } from '@/ui/media/ImageAttachments';
import { isSendableImage } from '@/ui/media/images';
import { useSpotifyStore } from '../state';
import { useSpotifyStrings } from '../hooks/useSpotifyStrings';
import { UserAvatar } from '../components/UserAvatar';

export function EditProfilePage() {
  const user = useSpotifyStore(state => state.currentUser);
  const updateProfile = useSpotifyStore(state => state.updateProfile);
  const [name, setName] = useState(user.name);
  const [avatar, setAvatar] = useState(user.avatar);
  const [photosOpen, setPhotosOpen] = useState(false);
  const back = useBackWithFallback('/profile', true);
  const s = useSpotifyStrings();

  useEffect(() => {
    if (!photosOpen) return;
    return BackDispatcher.register('spotify.profile.photos', () => {
      if (window.__OS__?.state.activeAppId !== 'spotify') return false;
      setPhotosOpen(false); return true;
    }, 200);
  }, [photosOpen]);

  if (photosOpen) return <ImageAttachmentGallery
    initial={avatar ? [avatar] : []}
    labels={{ imageAdd: s.profile_change_photo, imageRemove: s.profile_remove_photo, imageGallery: s.profile_gallery, imageDone: s.profile_done, imageCancel: s.profile_cancel, imageEmpty: s.profile_gallery_empty, imageUnavailable: s.profile_photo_unavailable }}
    limit={1}
    accentColor="#15883e"
    cancel={{ 'data-action': 'spotify.profile.photos.cancel', onClick: () => setPhotosOpen(false) } as React.ButtonHTMLAttributes<HTMLButtonElement>}
    select={(path, toggle) => ({ 'data-action': 'spotify.profile.photos.select', 'data-action-params': JSON.stringify({ path }), onClick: toggle } as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    confirm={(paths, fail) => ({ 'data-action': 'spotify.profile.photos.done', onClick: () => {
      if (paths.some(path => !isSendableImage(path))) { fail(); return; }
      setAvatar(paths[0]); setPhotosOpen(false);
    } } as React.ButtonHTMLAttributes<HTMLButtonElement>)}
  />;

  return <section className="flex h-full min-h-0 flex-col bg-[#121212] pt-10 text-white">
    <header className="flex shrink-0 items-center justify-between gap-2 px-4 pb-3">
      <button type="button" data-action="spotify.profile.cancel" onClick={back} className="min-h-11 px-1 text-sm">{s.profile_cancel}</button>
      <h1 className="text-center text-base font-bold">{s.profile_edit_title}</h1>
      <button type="button" data-action="spotify.profile.save" disabled={!name.trim()} onClick={() => { updateProfile(name, avatar); back(); }} className="min-h-11 px-1 text-sm font-bold text-[#1ed760] disabled:opacity-40">{s.profile_save}</button>
    </header>
    <main data-scroll-container="main" data-scroll-direction="vertical" className="min-h-0 flex-1 overflow-y-auto px-6 pb-8">
      <div className="my-6 flex flex-col items-center gap-3">
        <div className={`flex h-28 w-28 items-center justify-center overflow-hidden rounded-full text-5xl font-bold ${user.color || 'bg-amber-700'}`}><UserAvatar user={{ ...user, avatar }} /></div>
        <button type="button" data-action="spotify.profile.photo.open" onClick={() => setPhotosOpen(true)} className="min-h-11 rounded-full border border-white/30 px-5 text-sm font-bold">{s.profile_change_photo}</button>
        {avatar && <button type="button" data-action="spotify.profile.photo.remove" onClick={() => setAvatar(undefined)} className="min-h-11 text-sm text-gray-300">{s.profile_remove_photo}</button>}
      </div>
      <label className="block text-sm font-semibold">{s.profile_name}<input data-action="spotify.profile.name.input" aria-label={s.profile_name} value={name} maxLength={30} onChange={event => setName(event.target.value)} className="mt-2 block h-12 w-full border-b border-white/60 bg-transparent text-xl outline-none focus:border-[#1ed760]" /></label>
      <p className="mt-4 text-sm leading-6 text-gray-400">{s.profile_name_hint}</p>
    </main>
  </section>;
}
