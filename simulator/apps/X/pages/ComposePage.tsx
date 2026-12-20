import { AttachmentEditor, AttachmentPreview } from '../ImageAttachments';
import React from 'react';
import { useBackWithFallback } from '@/os/hooks/useBackWithFallback';
import { KeyboardService } from '@/os/keyboard/KeyboardService';
import { useSearchParams } from 'react-router-dom';
import { IcGlobe } from '../res/icons';
import { useXStore, selectUser } from '../state';
import { useXResolvedPost } from '../data/view';
import { useXGestures } from '../hooks/useXGestures';
import { useXStrings } from '../hooks/useXStrings';
import { XImage, XPostPhotos } from '../components/XMedia';

export const ComposePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const quotedPostIdFromUrl = searchParams.get('quotedPostId');

  const user = useXStore(selectUser);
  const addPost = useXStore(s => s.addPost);
  const pendingQuotedPostId = useXStore(s => s.pendingQuotedPostId);
  const setPendingQuotedPostId = useXStore(s => s.setPendingQuotedPostId);
  const draftKey='compose';
  const content=useXStore(s=>s.composeDrafts?.[draftKey]||'');
  const setContent=(value:string)=>useXStore.getState().setComposeDraft(draftKey,value);
  const images=useXStore(s=>s.imageDrafts?.[draftKey]);
  const image=images?.[0];
  const { bindBack, bindTap } = useXGestures();
  const returnAfterPost=useBackWithFallback('/');
  const s = useXStrings();

  const effectiveQuotedPostId = quotedPostIdFromUrl || pendingQuotedPostId;
  const quotedPost = useXResolvedPost(effectiveQuotedPostId || '');



  const handlePost = () => {
    const trimmed = content.trim();
    if (!trimmed&&!image) return;

    try {
      if(!addPost(trimmed, image, effectiveQuotedPostId ?? undefined, images)) return;
      setContent('');
      setPendingQuotedPostId(null);
      (document.activeElement as HTMLElement|null)?.blur();
      KeyboardService.hide();
      returnAfterPost();
    } catch (error) {
      console.error('Error posting:', error);
    }
  };

  return (
    <div className="flex flex-col h-full bg-app-bg text-app-text relative pt-10">
      <div className="flex justify-between items-center px-4 py-2" data-keep-keyboard="true">
        <button {...bindBack()} onClick={() => {
          (document.activeElement as HTMLElement|null)?.blur();
          KeyboardService.hide();
          returnAfterPost();
        }} className="text-app-text text-base">{s.compose_cancel}</button>
        <button
          {...bindTap(
            { kind: 'action', id: 'compose.post.submit' },
            {
              params: { content, quotedPostId: effectiveQuotedPostId },
              onTrigger: handlePost,
            },
          )}
          disabled={!content.trim()&&!image}
          className={`px-4 py-1.5 rounded-full font-bold text-sm text-white ${content.trim()||image ? 'bg-blue-500' : 'bg-blue-500/50'}`}
        >
          {s.compose_submit}
        </button>
      </div>

      <div className="flex px-4 gap-3 flex-1 min-h-0 overflow-y-auto mt-4 flex-col">
        <div className="flex gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden shrink-0">
            {user.avatar ? (
              <XImage src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-pink-600 font-bold">{user.name[0]}</div>
            )}
          </div>
          <div className="flex-1 pt-1">
            <textarea
              className="x-compose-input w-full bg-transparent text-xl outline-none resize-none placeholder-gray-500"
              aria-label={s.compose_placeholder}
              placeholder={s.compose_placeholder}
              value={content}
              onChange={(event) => setContent(event.target.value)}
              autoFocus={!image}
              data-action="compose.content.input"
              data-action-type="input"
              data-action-params={JSON.stringify({ value: content })}
              rows={image?2:4}
            />
          </div>
        </div>

        <AttachmentPreview draftKey={draftKey}/>
        {quotedPost && (
          <div className="mt-2 rounded-xl border border-app-border overflow-hidden">
            <div className="p-3 bg-app-surface">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden shrink-0">
                  {quotedPost.author?.avatar ? (
                    <XImage src={quotedPost.author.avatar} alt={quotedPost.author.name} className="w-full h-full object-cover" />
                  ) : null}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-sm text-app-text truncate">{quotedPost.author?.name}</span>
                    {quotedPost.author?.verified && <span className="text-blue-400 text-xs">✓</span>}
                  </div>
                  <div className="text-gray-500 text-xs">{quotedPost.author?.id ? `@${quotedPost.author.id}` : ''}</div>
                </div>
              </div>
              <div className="text-app-text text-sm line-clamp-4 whitespace-pre-wrap">{quotedPost.content}</div><XPostPhotos post={quotedPost}/>
            </div>
          </div>
        )}
      </div>

      <div className="pb-2 shrink-0" data-keep-keyboard="true">
        <div className="px-4 py-3 border-t border-app-border flex items-center gap-2 text-blue-400 font-bold text-sm">
          <IcGlobe size={16} />
          <span>{s.compose_reply_permission}</span>
        </div>
        <div className="x-compose-toolbar">
          <AttachmentEditor draftKey={draftKey}/>
          <span className="text-gray-500 text-sm" aria-live="polite">{[...content].length}</span>
        </div>
      </div>
    </div>
  );
};
