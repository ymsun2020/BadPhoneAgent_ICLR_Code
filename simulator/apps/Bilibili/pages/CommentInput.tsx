import { KeyboardService } from '@/os/keyboard/KeyboardService';
import { Image as ImageIcon, AtSign, Smile } from 'lucide-react';
import { AttachmentEditor } from '../ImageAttachments';
import { useBilibiliStore } from '../state';
import React, { useEffect, useRef, useState } from 'react';
import type { TransitionId } from '../navigation.declaration';
import { useBilibiliGestures } from '../hooks/useBilibiliGestures';

export const CommentInputPill: React.FC<{
    openTransitionId: TransitionId;
    placeholder: string;
}> = ({ openTransitionId, placeholder }) => {
    const { bindTap } = useBilibiliGestures();
    return (
        <div
            className="flex-shrink-0 bg-app-surface border-t border-gray-100 flex items-center px-4 py-2 gap-3 pb-safe z-50"
            data-keep-keyboard="true"
        >
            <div
                className="flex-1 bg-gray-100 rounded-full h-9 flex items-center px-4 text-sm text-gray-400 cursor-pointer active:opacity-70"
                {...bindTap(openTransitionId)}
            >
                {placeholder}
            </div>
            <div className="flex items-center gap-1 text-gray-400">
                <span className="text-xl">😊</span>
            </div>
        </div>
    );
};

export const CommentInputPanel: React.FC<{
    submitActionId: string;
    submitParams: Record<string, string>;
    placeholder: string;
    sendLabel: string;
    onSubmit: (text: string) => void;
    imageDraftKey?: string;
}> = ({ submitActionId, submitParams, placeholder, sendLabel, onSubmit, imageDraftKey }) => {
    const { bindTap, bindBack } = useBilibiliGestures();
    const [localDraft, setLocalDraft] = useState('');
    const saved=useBilibiliStore(s=>imageDraftKey?s.drafts[imageDraftKey]||'':'');
    const images=useBilibiliStore(s=>imageDraftKey?s.imageDrafts?.[imageDraftKey]:undefined);
    const share=useBilibiliStore(s=>imageDraftKey?!!s.commentShareDrafts?.[imageDraftKey]:false);
    const draft=imageDraftKey?saved:localDraft;
    const setDraft=(value:string)=>imageDraftKey?useBilibiliStore.getState().updateSocialDraft(imageDraftKey,value):setLocalDraft(value);
    const inputRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    const canSend = draft.trim().length > 0 || !!images?.length;

    return (
        <>
            {/* 遮罩：盖住内容区，点击关闭面板（pop ?commentInput） */}
            <div className="absolute inset-0 z-[90] bg-black/40" {...bindBack()} />
            <div
                className="flex-shrink-0 bg-app-surface border-t border-gray-100 px-4 pt-3 pb-safe z-[100] relative"
                data-keep-keyboard="true"
            >
                <textarea
                    ref={inputRef}
                    rows={2}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder={placeholder}
                    aria-label={placeholder}
                    className="w-full bg-gray-100 rounded-lg px-3 py-2 text-[15px] text-app-text placeholder-gray-400 outline-none resize-none"
                />
                {imageDraftKey&&!!images?.length&&<AttachmentEditor draftKey={imageDraftKey}/>}
                <div className="flex items-center justify-between py-2">
                    {imageDraftKey&&<label className="flex items-center gap-2 text-sm text-app-text-muted"><input type="checkbox" style={{accentColor:'#fb7299'}} checked={share} onChange={e=>useBilibiliStore.getState().setCommentShare(imageDraftKey,e.target.checked)}/>转到动态</label>}
                    <button aria-label="提及用户" onPointerDown={e=>e.preventDefault()} onClick={()=>setDraft(draft+'@')}><AtSign size={23}/></button>
                    <button aria-label="插入表情" onPointerDown={e=>e.preventDefault()} onClick={()=>setDraft(draft+'[微笑]')}><Smile size={23}/></button>
                    {imageDraftKey&&<button aria-label="添加图片" {...bindTap('bilibili.attachments.open',{params:{draftKey:imageDraftKey},beforeTrigger:()=>{document.activeElement instanceof HTMLElement&&document.activeElement.blur();KeyboardService.hide();}})}><ImageIcon size={23}/></button>}
                    <button
                        type="button"
                        disabled={!canSend}
                        onPointerDown={(e) => e.preventDefault()}
                        {...(canSend
                            ? bindTap(
                                  { kind: 'action', id: submitActionId },
                                  {
                                      params: { ...submitParams, message: draft },
                                      onTrigger: () => onSubmit(draft.trim()),
                                  },
                              )
                            : {})}
                        className={`px-5 h-8 rounded-full text-sm font-medium ${
                            canSend ? 'bg-app-primary text-white' : 'bg-gray-200 text-gray-400'
                        }`}
                    >
                        {sendLabel}
                    </button>
                </div>
            </div>
        </>
    );
};
