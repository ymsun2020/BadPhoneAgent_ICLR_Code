import {formatCreatedLabel} from './localeDisplay';
import { useEffect, useMemo, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { Avatar, MainTabLayout, PageHeader, PostRow, TextComposer } from './components';
import { useMosaicStrings } from './hooks/useMosaicStrings';
import { useAppNavigate } from './navigation';
import { IcCompose, IcReport, IcSearch, IcSend } from './res/icons';
import { useMosaicStore } from './state';
import { useBackWithFallback } from '@/os/hooks/useBackWithFallback';

export function FeedPage() {
  const posts = useMosaicStore((state) => state.posts);
  const {go} = useAppNavigate();
  const s = useMosaicStrings();
  return (
    <MainTabLayout>
      <div className="flex h-full flex-col">
        <PageHeader title={s.wordmark} action={
          <button data-trigger="mosaic.compose.open" onClick={() => go('mosaic.compose.open')} className="flex h-11 w-11 items-center justify-center text-(--app-primary) active:scale-95 focus-visible:outline-2 focus-visible:outline-(--app-primary)" aria-label={s.compose_open}><IcCompose size={21} /></button>
        } />
        <div className="border-b border-(--app-c-rule) px-[18px] py-4">
          <p className="text-[10px] font-bold tracking-[0.18em] text-(--app-primary)">{s.feed_kicker}</p>
          <h2 className="mt-1 font-serif text-2xl font-semibold tracking-tight">{s.feed_title}</h2>
        </div>
        <main className="min-h-0 flex-1 overflow-y-auto" data-scroll-container="main" data-scroll-direction="vertical">
          {Object.values(posts).length ? Object.values(posts).map((post) => <PostRow key={post.id} post={post} onOpen={() => go('mosaic.post.open', {postId: post.id})} />) : <Empty text={s.feed_empty} />}
        </main>
      </div>
    </MainTabLayout>
  );
}

export function SearchPage() {
  const [query, setQuery] = useState('');
  const posts = useMosaicStore((state) => state.posts);
  const {go} = useAppNavigate();
  const s = useMosaicStrings();
  const results = useMemo(() => {
    const clean = query.trim().toLocaleLowerCase();
    return Object.values(posts).filter((post) => !clean || post.body.toLocaleLowerCase().includes(clean));
  }, [posts, query]);
  return (
    <MainTabLayout>
      <div className="flex h-full flex-col">
        <PageHeader title={s.search_title} />
        <label className="relative block border-b border-(--app-c-rule) px-[18px] py-3">
          <IcSearch className="absolute left-7 top-1/2 -translate-y-1/2 text-(--app-c-muted-ink)" size={18} />
          <input data-action="mosaic.search.input" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={s.search_placeholder} className="h-11 w-full border border-(--app-c-rule) bg-(--app-c-raised-paper) pl-10 pr-3 text-[15px] outline-none placeholder:text-(--app-c-muted-ink) focus:border-(--app-primary)" />
        </label>
        <main className="min-h-0 flex-1 overflow-y-auto" data-scroll-container="main" data-scroll-direction="vertical">
          {results.length ? results.map((post) => <PostRow key={post.id} post={post} onOpen={() => go('mosaic.post.open', {postId: post.id})} />) : <Empty text={s.search_empty} />}
        </main>
      </div>
    </MainTabLayout>
  );
}

export function ComposePage() {
  const [body, setBody] = useState('');
  const addPost = useMosaicStore((state) => state.addPost);
  const {go} = useAppNavigate();
  const s = useMosaicStrings();
  const submit = () => {
    if (!body.trim()) return;
    addPost(body);
    go('mosaic.tab.feed', {}, {mode: 'replace'});
  };
  return (
    <div className="flex h-full flex-col">
      <PageHeader title={s.compose_title} back action={<button data-action="mosaic.compose.submit" disabled={!body.trim()} onClick={submit} className="min-h-11 px-2 text-sm font-bold text-(--app-primary) disabled:opacity-35 active:scale-95">{s.compose_submit}</button>} />
      <main className="flex-1 bg-(--app-c-raised-paper) p-[18px]">
        <textarea data-action="mosaic.compose.content.input" autoFocus value={body} onChange={(event) => setBody(event.target.value)} placeholder={s.compose_placeholder} className="h-48 w-full resize-none bg-transparent font-serif text-xl leading-8 outline-none placeholder:text-(--app-c-muted-ink)" />
        <div className="mt-4 h-px bg-(--app-c-rule)" />
      </main>
    </div>
  );
}

export function PostPage() {
  const {postId = ''} = useParams();
  const [reply, setReply] = useState('');
  const post = useMosaicStore((state) => state.posts[postId]);
  const currentUser = useMosaicStore((state) => state.currentUser);
  const users = useMosaicStore((state) => state.users);
  const markPostOpened = useMosaicStore((state) => state.markPostOpened);
  const addReply = useMosaicStore((state) => state.addReply);
  const {go} = useAppNavigate();
  const s = useMosaicStrings();
  useEffect(() => { markPostOpened(postId); }, [markPostOpened, postId]);
  if (!post) return <div className="flex h-full flex-col"><PageHeader title={s.post_title} back /><Empty text={s.post_missing} /></div>;
  const author = post.authorId === currentUser.id ? currentUser : users[post.authorId] ?? currentUser;
  return (
    <div className="flex h-full flex-col">
      <PageHeader title={s.post_title} back action={<button data-trigger="mosaic.report.open" onClick={() => go('mosaic.report.open', {postId})} className="flex h-11 w-11 items-center justify-center text-(--app-c-muted-ink) active:scale-95" aria-label={s.report_open}><IcReport size={20} /></button>} />
      <main className="min-h-0 flex-1 overflow-y-auto" data-scroll-container="main" data-scroll-direction="vertical">
        <article className="border-b border-(--app-c-rule) bg-(--app-c-raised-paper) px-[18px] py-5">
          <div className="flex items-center gap-3"><Avatar user={author} /><div><p className="font-semibold">{author.name}</p><p className="text-xs text-(--app-c-muted-ink)">@{author.handle}</p></div></div>
          <p className="mt-5 whitespace-pre-wrap font-serif text-[20px] leading-8">{post.body}</p>
          <p className="mt-4 text-xs text-(--app-c-muted-ink)">{formatCreatedLabel(post.createdLabel)}</p>
        </article>
        <h2 className="border-b border-(--app-c-rule) px-[18px] py-3 text-xs font-bold tracking-[0.14em] text-(--app-c-muted-ink)">{s.replies_title}</h2>
        {post.replies.length ? post.replies.map((item) => {
          const user = item.authorId === currentUser.id ? currentUser : users[item.authorId] ?? currentUser;
          return <div key={item.id} className="flex gap-3 border-b border-(--app-c-rule) px-[18px] py-4"><Avatar user={user} size="sm" /><div><p className="text-sm font-semibold">{user.name}</p><p className="mt-1 text-[15px] leading-6">{item.body}</p></div></div>;
        }) : <Empty text={s.replies_empty} compact />}
      </main>
      <TextComposer value={reply} onChange={setReply} placeholder={s.reply_placeholder} actionLabel={s.reply_submit} inputActionId="mosaic.reply.content.input" actionId="mosaic.reply.submit" onSubmit={() => {addReply(postId, reply); setReply('');}} />
    </div>
  );
}

export function MessagesPage() {
  const conversations = useMosaicStore((state) => state.conversations);
  const users = useMosaicStore((state) => state.users);
  const {go} = useAppNavigate();
  const s = useMosaicStrings();
  return (
    <MainTabLayout>
      <div className="flex h-full flex-col">
        <PageHeader title={s.messages_title} />
        <main className="min-h-0 flex-1 overflow-y-auto">
          {Object.values(conversations).length ? Object.values(conversations).map((conversation) => {
            const user = users[conversation.participantId] ?? {id: conversation.participantId, name: conversation.participantId, handle: conversation.participantId, bio: ''};
            const last = conversation.messages.at(-1);
            return <button key={conversation.id} data-trigger="mosaic.conversation.open" onClick={() => go('mosaic.conversation.open', {conversationId: conversation.id})} className="flex w-full gap-3 border-b border-(--app-c-rule) px-[18px] py-4 text-left active:scale-[0.995]"><Avatar user={user} /><span className="min-w-0 flex-1"><span className="font-semibold">{user.name}</span><span className="mt-1 block truncate text-sm text-(--app-c-muted-ink)">{last?.body}</span></span><span className="text-xs text-(--app-c-muted-ink)">{formatCreatedLabel(last?.createdLabel)}</span></button>;
          }) : <Empty text={s.messages_empty} />}
        </main>
      </div>
    </MainTabLayout>
  );
}

export function ConversationPage() {
  const {conversationId = ''} = useParams();
  const [body, setBody] = useState('');
  const conversation = useMosaicStore((state) => state.conversations[conversationId]);
  const currentUser = useMosaicStore((state) => state.currentUser);
  const users = useMosaicStore((state) => state.users);
  const sendMessage = useMosaicStore((state) => state.sendMessage);
  const s = useMosaicStrings();
  const user = conversation ? users[conversation.participantId] : undefined;
  return (
    <div className="flex h-full flex-col">
      <PageHeader title={user?.name ?? s.messages_title} back />
      <main className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-(--app-c-raised-paper) px-[18px] py-5" data-scroll-container="main" data-scroll-direction="vertical">
        {conversation?.messages.map((message) => {
          const mine = message.senderId === currentUser.id;
          return <div key={message.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}><div className={`max-w-[82%] border px-3 py-2 text-[15px] leading-6 ${mine ? 'border-(--app-primary) bg-(--app-c-signal-soft)' : 'border-(--app-c-rule) bg-(--app-c-paper)'}`}><p className="text-[10px] font-bold uppercase tracking-wider text-(--app-c-muted-ink)">{mine ? s.sent_by_you : user?.name}</p><p>{message.body}</p></div></div>;
        })}
      </main>
      <div className="border-t border-(--app-c-rule) bg-(--app-c-paper) px-3 pb-7 pt-3"><div className="flex items-center gap-2"><input data-action="mosaic.message.content.input" value={body} onChange={(event) => setBody(event.target.value)} placeholder={s.message_placeholder} className="h-11 min-w-0 flex-1 border border-(--app-c-rule) bg-(--app-c-raised-paper) px-3 outline-none focus:border-(--app-primary)" /><button data-action="mosaic.message.send" disabled={!body.trim() || !conversation} onPointerDown={(event) => {event.preventDefault(); sendMessage(conversationId, body); setBody('');}} className="flex h-11 w-11 items-center justify-center bg-(--app-primary) text-white disabled:opacity-35 active:scale-95" aria-label={s.message_send}><IcSend size={18} /></button></div></div>
    </div>
  );
}

const reportReasons = [
  {value: 'spam', key: 'report_spam' as const},
  {value: 'harassment', key: 'report_harassment' as const},
  {value: 'misinformation', key: 'report_misinformation' as const},
];

export function ReportPage() {
  const {postId = ''} = useParams();
  const {search} = useLocation();
  const reason = new URLSearchParams(search).get('reason') ?? '';
  const reportPost = useMosaicStore((state) => state.reportPost);
  const {go, back} = useAppNavigate();
  const s = useMosaicStrings();
  return (
    <div className="flex h-full flex-col">
      <PageHeader title={s.report_title} back />
      <main className="flex-1 px-[18px] py-5">
        <p className="text-sm leading-6 text-(--app-c-muted-ink)">{s.report_explainer}</p>
        <div className="mt-5 border-y border-(--app-c-rule)">{reportReasons.map((item) => <button key={item.value} data-trigger="mosaic.report.reason.select" onClick={() => go('mosaic.report.reason.select', {postId, reason: item.value})} className="flex min-h-14 w-full items-center justify-between border-b border-(--app-c-rule) px-1 text-left last:border-b-0 active:scale-[0.995]"><span>{s[item.key]}</span><span className={`h-4 w-4 border ${reason === item.value ? 'border-(--app-primary) bg-(--app-primary)' : 'border-(--app-c-muted-ink)'}`} /></button>)}</div>
        {!reason && <p className="mt-3 text-sm text-(--app-primary)">{s.report_select_first}</p>}
      </main>
      <div className="border-t border-(--app-c-rule) p-[18px]"><button data-action="mosaic.report.submit" disabled={!reason} onClick={() => {reportPost(postId, reason); back(reason ? 2 : 1);}} className="h-12 w-full bg-(--app-primary) text-sm font-bold text-white disabled:opacity-35 active:scale-[0.99]">{s.report_submit}</button></div>
    </div>
  );
}

export function ProfilePage() {
  const currentUser = useMosaicStore((state) => state.currentUser);
  const posts = useMosaicStore((state) => state.posts);
  const {go} = useAppNavigate();
  const s = useMosaicStrings();
  return (
    <MainTabLayout>
      <div className="flex h-full flex-col">
        <PageHeader title={s.profile_title} />
        <main className="min-h-0 flex-1 overflow-y-auto">
          <section className="border-b border-(--app-c-rule) bg-(--app-c-raised-paper) px-[18px] py-5"><div className="flex items-start justify-between"><Avatar user={currentUser} size="lg" /><button data-trigger="mosaic.profile.edit.open" onClick={() => go('mosaic.profile.edit.open')} className="min-h-11 border border-(--app-c-rule) px-4 text-sm font-semibold active:scale-95">{s.profile_edit}</button></div><h2 className="mt-4 font-serif text-2xl font-semibold">{currentUser.name}</h2><p className="text-sm text-(--app-c-muted-ink)">@{currentUser.handle}</p><p className="mt-3 text-[15px] leading-6">{currentUser.bio}</p></section>
          <h3 className="border-b border-(--app-c-rule) px-[18px] py-3 text-xs font-bold tracking-[0.14em] text-(--app-c-muted-ink)">{s.profile_posts}</h3>
          {currentUser.postIds.map((id) => posts[id]).filter(Boolean).map((post) => <PostRow key={post.id} post={post} onOpen={() => go('mosaic.post.open', {postId: post.id})} />)}
        </main>
      </div>
    </MainTabLayout>
  );
}

export function EditProfilePage() {
  const currentUser = useMosaicStore((state) => state.currentUser);
  const updateProfile = useMosaicStore((state) => state.updateProfile);
  const [name, setName] = useState(currentUser.name);
  const [bio, setBio] = useState(currentUser.bio);
  const back = useBackWithFallback('/profile', true);
  const s = useMosaicStrings();
  const save = () => {updateProfile(name, bio); back();};
  return (
    <div className="flex h-full flex-col">
      <PageHeader title={s.profile_edit_title} back onBack={back} action={<button data-action="mosaic.profile.save" disabled={!name.trim()} onClick={save} className="min-h-11 px-2 text-sm font-bold text-(--app-primary) disabled:opacity-35 active:scale-95">{s.profile_save}</button>} />
      <main data-scroll-container="main" data-scroll-direction="vertical" className="min-h-0 flex-1 overflow-y-auto space-y-5 bg-(--app-c-raised-paper) p-[18px]">
        <label className="block"><span className="mb-2 block text-xs font-bold tracking-[0.12em] text-(--app-c-muted-ink)">{s.profile_name}</span><input data-action="mosaic.profile.name.input" value={name} onChange={(event) => setName(event.target.value)} className="h-12 w-full border border-(--app-c-rule) bg-(--app-c-paper) px-3 outline-none focus:border-(--app-primary)" /></label>
        <label className="block"><span className="mb-2 block text-xs font-bold tracking-[0.12em] text-(--app-c-muted-ink)">{s.profile_bio}</span><textarea data-action="mosaic.profile.bio.input" value={bio} onChange={(event) => setBio(event.target.value)} rows={4} className="w-full resize-none border border-(--app-c-rule) bg-(--app-c-paper) px-3 py-3 outline-none focus:border-(--app-primary)" /></label>
      </main>
    </div>
  );
}

function Empty({text, compact = false}: {text: string; compact?: boolean}) {
  return <div className={`flex items-center justify-center px-6 text-center text-sm text-(--app-c-muted-ink) ${compact ? 'min-h-24' : 'min-h-48'}`}>{text}</div>;
}
