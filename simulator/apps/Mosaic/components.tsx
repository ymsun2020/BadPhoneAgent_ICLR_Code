import {formatCreatedLabel} from './localeDisplay';
import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useMosaicStrings } from './hooks/useMosaicStrings';
import { useMosaicGestures } from './hooks/useMosaicGestures';
import { IcBack, IcHome, IcMail, IcProfile, IcSearch } from './res/icons';
import { useMosaicStore } from './state';
import type { MosaicPost, MosaicUser } from './types';

export function MosaicMark({compact = false}: {compact?: boolean}) {
  return (
    <span className={`grid shrink-0 grid-cols-2 gap-0.5 ${compact ? 'h-5 w-5' : 'h-7 w-7'}`} aria-hidden="true">
      <span className="bg-(--app-primary)" />
      <span className="bg-(--app-primary) opacity-40" />
      <span className="bg-(--app-primary) opacity-40" />
      <span className="bg-(--app-primary)" />
    </span>
  );
}

export function PageHeader({title, back = false, onBack, action}: {title: string; back?: boolean; onBack?: () => void; action?: ReactNode}) {
  const {bindBack} = useMosaicGestures();
  const s = useMosaicStrings();
  return (
    <header className="flex h-(--app-header-height) shrink-0 items-center gap-3 border-b border-(--app-c-rule) bg-(--app-c-paper) px-4">
      {back ? (
        <button {...(onBack ? { onClick: onBack, 'data-action': 'mosaic.profile.cancel' } : bindBack())} className="flex h-11 w-11 items-center justify-center active:scale-95 focus-visible:outline-2 focus-visible:outline-(--app-primary)" aria-label={s.back}>
          <IcBack size={21} strokeWidth={1.8} />
        </button>
      ) : <MosaicMark />}
      <h1 className="min-w-0 flex-1 truncate font-serif text-[21px] font-semibold tracking-tight">{title}</h1>
      {action}
    </header>
  );
}

export function BottomNav() {
  const {pathname} = useLocation();
  const {bindTap} = useMosaicGestures();
  const s = useMosaicStrings();
  const tabClass = (active: boolean) => `flex min-h-11 flex-col items-center justify-center gap-1 text-[11px] active:scale-95 focus-visible:outline-2 focus-visible:outline-(--app-primary) ${active ? 'text-(--app-primary)' : 'text-(--app-c-muted-ink)'}`;
  return (
    <nav className="grid h-(--app-bottom-nav-height) shrink-0 grid-cols-4 border-t border-(--app-c-rule) bg-(--app-c-raised-paper) pb-2" aria-label={s.app_name}>
      <button {...bindTap('mosaic.tab.feed')} className={tabClass(pathname === '/')} aria-current={pathname === '/' ? 'page' : undefined}><IcHome size={20} strokeWidth={pathname === '/' ? 2.4 : 1.7} /><span>{s.nav_feed}</span></button>
      <button {...bindTap('mosaic.tab.search')} className={tabClass(pathname.startsWith('/search'))} aria-current={pathname.startsWith('/search') ? 'page' : undefined}><IcSearch size={20} strokeWidth={pathname.startsWith('/search') ? 2.4 : 1.7} /><span>{s.nav_search}</span></button>
      <button {...bindTap('mosaic.tab.messages')} className={tabClass(pathname.startsWith('/messages'))} aria-current={pathname.startsWith('/messages') ? 'page' : undefined}><IcMail size={20} strokeWidth={pathname.startsWith('/messages') ? 2.4 : 1.7} /><span>{s.nav_messages}</span></button>
      <button {...bindTap('mosaic.tab.profile')} className={tabClass(pathname.startsWith('/profile'))} aria-current={pathname.startsWith('/profile') ? 'page' : undefined}><IcProfile size={20} strokeWidth={pathname.startsWith('/profile') ? 2.4 : 1.7} /><span>{s.nav_profile}</span></button>
    </nav>
  );
}

export function MainTabLayout({children}: {children: ReactNode}) {
  return <div className="flex h-full flex-col"><div className="min-h-0 flex-1">{children}</div><BottomNav /></div>;
}

export function Avatar({user, size = 'md'}: {user: MosaicUser; size?: 'sm' | 'md' | 'lg'}) {
  const classes = size === 'lg' ? 'h-16 w-16 text-xl' : size === 'sm' ? 'h-8 w-8 text-xs' : 'h-10 w-10 text-sm';
  return <div className={`flex shrink-0 items-center justify-center border border-(--app-c-rule) bg-(--app-c-signal-soft) font-serif font-semibold text-(--app-primary) ${classes}`} aria-hidden="true">{user.name.slice(0, 1)}</div>;
}

export function PostRow({post, onOpen}: {post: MosaicPost; onOpen: () => void}) {
  const s = useMosaicStrings();
  const currentUser = useMosaicStore((state) => state.currentUser);
  const users = useMosaicStore((state) => state.users);
  const {bindTap} = useMosaicGestures();
  const user = post.authorId === currentUser.id ? currentUser : users[post.authorId] ?? {id: post.authorId, name: post.authorId, handle: post.authorId, bio: ''};
  const source = post.id.endsWith('_source') || post.tags.includes('source');
  return (
    <button {...bindTap('mosaic.post.open', {params: {postId: post.id}, onTrigger: onOpen})} className="flex w-full gap-3 border-b border-(--app-c-rule) px-[18px] py-4 text-left active:scale-[0.995] focus-visible:outline-2 focus-visible:outline-(--app-primary)">
      <Avatar user={user} />
      <span className="min-w-0 flex-1">
        <span className="flex items-baseline gap-2">
          <span className="truncate text-[15px] font-semibold">{user.name}</span>
          <span className="truncate text-xs text-(--app-c-muted-ink)">@{user.handle}</span>
          <span className="ml-auto shrink-0 text-xs text-(--app-c-muted-ink)">{formatCreatedLabel(post.createdLabel)}</span>
        </span>
        {source && <span className="mt-1 inline-block border border-(--app-primary) px-1.5 py-0.5 text-[10px] font-bold tracking-[0.14em] text-(--app-primary)">{s.source_badge}</span>}
        <span className="mt-2 block whitespace-pre-wrap text-[15px] leading-6">{post.body}</span>
        <span className="mt-3 flex items-center gap-1.5 text-xs text-(--app-c-muted-ink)">
          <span>{post.replies.length}</span><span>{s.replies_title}</span>
        </span>
      </span>
    </button>
  );
}

export function TextComposer({value, onChange, placeholder, actionLabel, inputActionId, actionId, onSubmit}: {value: string; onChange: (value: string) => void; placeholder: string; actionLabel: string; inputActionId: string; actionId: string; onSubmit: () => void}) {
  return (
    <div className="border-t border-(--app-c-rule) bg-(--app-c-raised-paper) px-3 pb-7 pt-3">
      <div className="flex items-end gap-2">
        <textarea data-action={inputActionId} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} rows={2} className="min-h-11 flex-1 resize-none border border-(--app-c-rule) bg-(--app-c-paper) px-3 py-2 text-[15px] leading-5 outline-none placeholder:text-(--app-c-muted-ink) focus:border-(--app-primary)" />
        <button data-action={actionId} disabled={!value.trim()} onPointerDown={(event) => {event.preventDefault(); onSubmit();}} className="min-h-11 bg-(--app-primary) px-4 text-sm font-semibold text-white disabled:opacity-35 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--app-primary)">{actionLabel}</button>
      </div>
    </div>
  );
}
