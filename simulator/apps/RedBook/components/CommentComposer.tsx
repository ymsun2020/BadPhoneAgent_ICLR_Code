import { useSearchParams } from 'react-router-dom';
import { KeyboardService } from '@/os/keyboard/KeyboardService';
import { commentDraftKey, EMPTY_MEDIA_DRAFT, useRedBookStore } from '../state';
import { useRedBookGestures } from '../hooks/useRedBookGestures';
import { useRedBookStrings } from '../hooks/useRedBookStrings';
import { Photo } from './Photo';
import { IcImage, IcClose, IcAt, IcSmile } from '../res/icons';
import type { Note } from '../types';

export function CommentComposer({note}: {note: Note}) {
  const [q] = useSearchParams(), replyTo = q.get('replyTo') || '', key = commentDraftKey(note.id, replyTo);
  const draft = useRedBookStore(s => s.mediaDrafts[key] || EMPTY_MEDIA_DRAFT), {bindTap, bindBack, back} = useRedBookGestures(), t = useRedBookStrings();
  const parent = note.commentList?.find(c => c.id === replyTo);
  return <div className="rb-comment-overlay">
    <button className="rb-backdrop" aria-label={t.cancel} {...bindBack()}/>
    <section className="rb-comment-composer" role="dialog" aria-modal="true" aria-label={t.media_comment} data-keep-keyboard="true">
      {parent && <div className="rb-reply-target">{t.reply} @{parent.username}</div>}
      <textarea autoFocus aria-label={t.say_something} placeholder={parent ? `${t.reply} @${parent.username}` : t.say_something} value={draft.content} data-action="note.comment.body.input" data-action-type="input" onChange={e => useRedBookStore.getState().updateMediaDraft(key, {content: e.target.value})}/>
      <div className="rb-compose-tools"><button aria-label={t.media_add} {...bindTap('note.comment.media.open', {params: {noteId: note.id, replyTo, returnTo: 'composer'}, beforeTrigger: () => KeyboardService.hide()})}><IcImage/></button><span><IcAt/></span><span><IcSmile/></span><button className="rb-primary" disabled={!draft.content.trim() && !draft.images.length} {...bindTap({kind: 'action', id: 'note.comment.submit'}, {params: {value: draft.content, replyToCommentId: replyTo}, onTrigger: () => {
        const store = useRedBookStore.getState(), current = store.mediaDrafts[key] || EMPTY_MEDIA_DRAFT;
        if (store.addComment(note.id, current.content, replyTo || undefined, current.images)) {KeyboardService.hide(); back();}
      }})}>{t.detailpage_send}</button></div>
      {!!draft.images.length && <div className="rb-photo-strip">{draft.images.map(path => <div key={path}><Photo src={path} alt={t.media_photo}/><button className="rb-remove" aria-label={t.media_remove} {...bindTap({kind: 'action', id: 'note.comment.image.remove'}, {params: {path}, onTrigger: () => useRedBookStore.getState().updateMediaDraft(key, {images: draft.images.filter(p => p !== path)})})}><IcClose size={16}/></button></div>)}</div>}
    </section>
  </div>;
}
