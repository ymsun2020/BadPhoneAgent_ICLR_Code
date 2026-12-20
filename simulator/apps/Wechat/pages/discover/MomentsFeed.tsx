
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocale } from '@/os/locale';
import { formatWechatRelativeTime } from '../../uiCopy';
import { useSearchParams } from 'react-router-dom';
import { dimens } from '../../res/dimens';
import { IcTrash, IcHeart, IcMessageSquare, IcSmile, IcImage, IcClose } from '../../res/icons';
import { KeyboardService, useKeyboard } from '../../../../os/keyboard';
import { useWechatStore, momentCommentDraftKey } from '../../state';
import { useShallow } from 'zustand/react/shallow';
import * as TimeService from '../../../../os/TimeService';
import { useWechatGestures } from '../../hooks/useWechatGestures';
import { WechatSmartImage } from '../../components/WechatSmartImage';
import { useWechatStrings } from '../../hooks/useWechatStrings';
import './Moments.css';

// A reset replaces the user object, so prior scroll positions are discarded too.
const scrollPositions = new WeakMap<object, number>();

export const MomentsFeed: React.FC = () => {
    const locale = useLocale();
    const t = useWechatStrings();
    const { user, moments, contacts } = useWechatStore(useShallow(s => ({
        user: s.user,
        moments: s.moments,
        contacts: s.contacts,
    })));
    const { bindTap, bindBack, back, go } = useWechatGestures();
    const scroll = useRef<HTMLDivElement>(null);
    useLayoutEffect(() => { if (scroll.current) scroll.current.scrollTop = scrollPositions.get(user) || 0; }, [user]);
    const addComment = useWechatStore(s => s.addMomentComment);
    const toggleLike = useWechatStore(s => s.toggleMomentLike);
    const [query] = useSearchParams();
    const momentId = query.get('momentId');
    const replyId = query.get('replyId') || undefined;
    const editing = query.get('mode') === 'comment' && moments.find(m => m.id === momentId);
    const editingId = editing ? editing.id : undefined;
    const reply = editing && editing.comments?.find(c => c.id === replyId);
    const draftKey = momentCommentDraftKey(momentId || '', replyId);
    const draft = useWechatStore(s => s.momentCommentDrafts?.[draftKey]?.content || '');
    const imagePath = useWechatStore(s => s.momentCommentDrafts?.[draftKey]?.imagePath);
    const updateDraft = (updates: { content?: string; imagePath?: string }) => {
        if (momentId) useWechatStore.getState().updateMomentCommentDraft(momentId, replyId, updates);
    };
    const [sending, setSending] = useState(false), [error, setError] = useState(false);
    const pending = useRef(false), mounted = useRef(true);
    const inputRef = useRef<HTMLTextAreaElement>(null);
    const { visible: keyboardVisible } = useKeyboard();
    const showActions = query.get('mode') === 'actions';
    useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);
    useEffect(() => { setError(false); }, [momentId, replyId]);
    useEffect(() => { if (editingId) inputRef.current?.focus(); }, [editingId, replyId]);
    useEffect(() => {
        if (editingId && keyboardVisible) document.getElementById(`moment-${editingId}`)?.scrollIntoView({ block: 'end' });
    }, [editingId, keyboardVisible]);
    const submit = async () => {
        if (!editing || (!draft.trim() && !imagePath) || (replyId && !reply) || pending.current) return;
        pending.current = true; setSending(true); setError(false);
        const id = await addComment(editing.id, draft, replyId, imagePath);
        pending.current = false;
        if (!mounted.current) return;
        setSending(false);
        if (id) { KeyboardService.hide(); back(); } else setError(true);
    };

    const filteredMoments = moments.filter(m => {
        // If it's me, show
        if (m.wxid === user.wxid) return true;

        // Find the contact
        const contact = contacts.find(c => c.wxid === m.wxid);
        if (!contact) return true;

        // If chat-only or hide-their-moments is true, filter it out
        if (contact.permissionMode === 'chatOnly' || contact.hideTheirMoments) return false;

        return true;
    });

    const formatMomentTime = (timestamp: number) => {
        return formatWechatRelativeTime(timestamp, TimeService.now(), locale);
    };

    return (
        <div className="bg-app-surface h-full flex flex-col relative" data-status-bar-foreground="light">
          <div ref={scroll} onScroll={e => scrollPositions.set(user, e.currentTarget.scrollTop)} className="flex-1 overflow-y-auto no-scrollbar pb-6" data-scroll-container="moments" data-scroll-direction="vertical">
            {/* 朋友圈封面区域 */}
            <div className="relative mb-14 h-[304px] bg-[#343434] flex flex-col items-center justify-center">
                <div className="text-(--app-c-tw-text-gray-400) text-(--app-settings-group-title-size) opacity-60">{t.discover_moments_cover_hint}</div>

                {/* 个人信息悬浮层 */}
                <div className="absolute right-4 bottom-[-32px] flex items-center z-20">
                    <span className="mr-4 mb-2 text-(--app-me-username-size) font-bold text-white drop-shadow-md">{user.name}</span>
                    <div
                        className="w-(--app-card-width-78) h-(--app-card-height-78) bg-app-surface p-(--app-card-padding-3) rounded-[10px] shadow-sm cursor-pointer"
                        {...bindTap<HTMLDivElement>('userProfile.open', { params: { id: user.wxid } })}
                    >
                        <WechatSmartImage src={user.avatar} className="w-full h-full rounded-[8px] object-cover" alt="" />
                    </div>
                </div>
            </div>

            {/* 动态列表 */}
            <div className="px-0">
                {filteredMoments.map((moment) => {
                    const isMe = moment.wxid === user.wxid;
                    return (
                        <div key={moment.id} id={`moment-${moment.id}`} className="flex px-5 py-5 border-b border-(--app-c-tw-border-gray-100)">
                            {/* 左侧头像 */}
                            <div
                                className="mr-3 flex-shrink-0 cursor-pointer"
                                {...bindTap<HTMLDivElement>('userProfile.open', { params: { id: moment.wxid } })}
                            >
                                <WechatSmartImage src={isMe ? user.avatar : moment.userAvatar} className="w-(--app-avatar-width-44) h-(--app-avatar-height-44) rounded-[4px] object-cover bg-(--app-c-tw-bg-gray-100)" alt="" />
                            </div>

                            {/* 右侧内容 */}
                            <div className="flex-1 min-w-0">
                                <button className="text-(--app-c-address-link-text) text-(--app-chat-bubble-text-size) font-bold mb-1 text-left" {...bindTap('userProfile.open', { params: { id: moment.wxid } })}>{moment.wxid === user.wxid ? user.name : moment.userName}</button>

                                {moment.content && (
                                    <div className="text-(--app-chat-bubble-text-size) text-(--app-c-common-text-primary) leading-relaxed mb-1.5 break-all">
                                        {moment.content}
                                    </div>
                                )}

                                {moment.images && moment.images.length > 0 && (
                                    <div className={`wc-moment-photos ${moment.images.length === 1 ? 'single' : ''}`}>
                                        {moment.images.map((img, i) => (
                                            <button key={i} aria-label={`${t.moment_image} ${i + 1}`} style={moment.images?.length === 4 && i === 2 ? { gridColumn: 1 } : undefined}
                                                {...bindTap('moments.image.open', { params: { momentId: moment.id, index: i } })}>
                                                <WechatSmartImage src={img} alt={t.moment_image}/>
                                            </button>
                                        ))}
                                    </div>
                                )}

                                <div className="flex items-center justify-between mt-2">
                                    <div className="flex items-center gap-3">
                                        <span className="text-(--app-c-tw-text-gray-400) text-(--app-chat-system-msg-text-size)">{formatMomentTime(moment.timestamp)}</span>

                                        {/* 位置信息已移动到时间右侧 */}
                                        {moment.location && (
                                            <div className="text-(--app-c-address-link-text) text-(--app-chat-system-msg-text-size) truncate max-w-(--app-discover-moments-feed-width-150)">
                                                {moment.location}
                                            </div>
                                        )}

                                        {/* 删除文字已替换为垃圾桶图标 */}
                                        {isMe && (
                                            <button className="text-(--app-c-address-link-text) active:opacity-60 cursor-pointer">
                                                <IcTrash size={dimens.icSizeTiny} strokeWidth={2.5} />
                                            </button>
                                        )}
                                    </div>
                                    <div className={`relative ${showActions && momentId === moment.id ? 'z-30' : ''}`}>
                                        {showActions && momentId === moment.id && <div className="absolute right-9 top-1/2 -translate-y-1/2 bg-[#4b4b4b] text-white rounded flex items-center w-[178px] h-[38px] shadow-sm">
                                            <button className="flex-1 flex justify-center items-center gap-1 border-r border-black/20"
                                                {...bindTap({ kind: 'action', id: 'moments.like.toggle' }, { params: { momentId: moment.id }, onTrigger: () => { toggleLike(moment.id); back(); } })}>
                                                <IcHeart size={17} />{moment.likedBy?.includes(user.wxid) ? t.common_cancel : t.moment_like}
                                            </button>
                                            <button className="flex-1 flex justify-center items-center gap-1"
                                                {...bindTap('moments.comment.open', { params: { momentId: moment.id }, onTrigger: () => go('moments.comment.open', { momentId: moment.id }, { mode: 'replace' }) })}><IcMessageSquare size={17} />{t.moment_comment}</button>
                                        </div>}
                                        <button aria-label={t.moment_actions} className="bg-[#f6f6f6] rounded-[3px] px-2 h-[22px] text-[#576b95] font-bold tracking-[2px] leading-none"
                                            {...(showActions && momentId === moment.id ? bindBack() : bindTap('moments.actions.open', { params: { momentId: moment.id } }))}>··</button>
                                    </div>
                                </div>
                                {(!!moment.comments?.length || !!moment.likedBy?.length) && <div className="mt-3 px-2 py-1 rounded-[3px] bg-[#f7f7f7] text-[14px] leading-[1.5]">
                                    {!!moment.likedBy?.length && <div className="text-[#576b95] border-b border-gray-200 py-1"><IcHeart size={14} className="inline mr-1" />{moment.likedBy.map(id => id === user.wxid ? user.name : contacts.find(c => c.wxid === id)?.name).join('，')}</div>}
                                    {moment.comments?.map(comment => <div key={comment.id} data-comment-id={comment.id} className="wc-moment-comment">
                                      <button className="text-left" {...bindTap('moments.comment.open', { params: { momentId: moment.id, replyId: comment.id } })}>
                                        <span className="text-[#576b95] font-semibold">{comment.userName}</span>
                                        {comment.replyToCommentId && <span> {t.moment_reply} {moment.comments?.find(c => c.id === comment.replyToCommentId)?.userName}</span>}
                                        ：{comment.content}
                                      </button>{comment.imagePath && <button className="wc-comment-photo" aria-label={t.moment_image}
                                        {...bindTap('moments.image.open', { params: { momentId: moment.id, commentId: comment.id } })}>
                                        <WechatSmartImage src={comment.imagePath} alt={t.moment_image}/>
                                      </button>}
                                    </div>)}
                                </div>}
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="py-12 flex flex-col items-center opacity-30">
                <div className="flex items-center gap-2 mb-1">
                    <div className="w-8 h-(--app-divider-height-1) bg-(--app-c-tw-bg-gray-400)"></div>
                    <div className="w-1 h-1 rounded-full bg-(--app-c-tw-bg-gray-400)"></div>
                    <div className="w-8 h-(--app-divider-height-1) bg-(--app-c-tw-bg-gray-400)"></div>
                </div>
            </div>
          </div>
          {showActions && <button aria-label={t.common_cancel} className="absolute inset-0 z-20" {...bindBack()} />}
          {editing && <div className="wc-comment-composer shrink-0 bg-[#f7f7f7] border-t border-gray-100 p-2 z-40" data-keep-keyboard="true">
            {error && <p role="alert" className="text-red-600 text-sm">{t.moment_image_error}</p>}
            {imagePath && <div className="wc-comment-attachment">
              <button aria-label={t.moment_media_preview} {...bindTap('moments.image.open', { params: { momentId: editing.id, draft: '1', replyId: replyId || '' }, beforeTrigger: () => { inputRef.current?.blur(); KeyboardService.hide(); } })}>
                <WechatSmartImage src={imagePath} alt={t.moment_image}/>
              </button>
              <button aria-label={t.moment_remove_image} disabled={sending} {...bindTap({ kind: 'action', id: 'moments.comment.image.remove' }, { onTrigger: () => updateDraft({ imagePath: undefined }) })}><IcClose size={16}/></button>
            </div>}
            <div className="flex items-center gap-2">
              <textarea ref={inputRef} aria-label={t.moment_comment} placeholder={reply ? `${t.moment_reply} ${reply.userName}：` : t.moment_placeholder}
                  value={draft} disabled={sending} maxLength={2000} rows={1} enterKeyHint="send" className="flex-1 min-w-0 bg-white rounded-[4px] px-2 py-2 text-[16px] resize-none outline-none"
                  {...bindTap({ kind: 'action', id: 'moments.comment.input' }, { params: { value: draft }, onTrigger: () => {} })}
                  onChange={e => updateDraft({ content: e.target.value })} onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); void submit(); } }} />
              <IcSmile size={25} aria-hidden="true" />
              <button aria-label={t.moment_add_image} disabled={sending}
                {...bindTap('moments.comment.media.open', { params: { commentMomentId: editing.id, replyId: replyId || '', albumId: 'all' }, beforeTrigger: () => { inputRef.current?.blur(); KeyboardService.hide(); } })}><IcImage size={25}/></button>
              <button className="bg-[#07c160] text-white rounded px-3 py-2 text-sm disabled:opacity-40" disabled={sending || (!draft.trim() && !imagePath)} data-keep-keyboard="true"
                  {...bindTap({ kind: 'action', id: 'moments.comment.submit' }, { onTrigger: () => { void submit(); } })}>{sending ? t.moment_sending : t.chat_send}</button>
            </div>
          </div>}
        </div>
    );
};
