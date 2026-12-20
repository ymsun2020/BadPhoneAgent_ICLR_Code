import { KeyboardService } from '@/os/keyboard/KeyboardService';
import React from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { useBilibiliStore } from '../state';
import { useCommentThread } from '../hooks/useCommentThreads';
import { useBilibiliGestures } from '../hooks/useBilibiliGestures';
import { useBilibiliStrings } from '../hooks/useBilibiliStrings';
import { CommentItem } from './CommentItem';
import { CommentInputPill, CommentInputPanel } from './CommentInput';
import { IcClose } from '../res/icons';

export const CommentDetailPage: React.FC = () => {
    const { bvid, rpid } = useParams<{ bvid: string; rpid: string }>();
    const [searchParams] = useSearchParams();
    const { bindBack, back } = useBilibiliGestures();
    const s = useBilibiliStrings();

    const { root, replies, rcount } = useCommentThread(bvid, rpid);
    const likedCommentIds = useBilibiliStore((st) => st.user.likedCommentIds);
    const addComment = useBilibiliStore((st) => st.addComment);
    const toggleCommentLike = useBilibiliStore((st) => st.toggleCommentLike);

    const inputOpen = searchParams.get('commentInput') === 'open';
    const isLiked = (id: string) => (likedCommentIds || []).includes(id);

    return (
        <div className="flex flex-col h-full bg-app-surface relative" data-status-bar-foreground="dark">
            {/* 顶栏 */}
            <div className="flex-shrink-0 pt-10 bg-app-surface border-b border-gray-100">
                <div className="flex items-center justify-between px-4 h-11">
                    <span className="text-base font-medium text-app-text">{s.comment_detail_title}</span>
                    <div className="p-1 cursor-pointer active:opacity-60" {...bindBack()}>
                        <IcClose size={22} className="text-gray-500" />
                    </div>
                </div>
            </div>

            {/* 主体 */}
            <div
                className="flex-1 overflow-y-auto no-scrollbar min-h-0"
                data-scroll-container="main"
                data-scroll-direction="vertical"
            >
                {root ? (
                    <>
                        {/* 根评论置顶 */}
                        <div className="px-4 pt-4">
                            <CommentItem
                                comment={root}
                                bvid={bvid!}
                                liked={isLiked(root.rpid)}
                                likeActionId="videoCommentDetail.like.toggle"
                                onToggleLike={toggleCommentLike}
                            />
                        </div>

                        {/* 分隔条 */}
                        <div className="h-2 bg-gray-50" />
                        <div className="px-4 py-3 text-sm font-medium text-app-text">
                            {s.comment_related_replies}{rcount}{s.comment_related_replies_unit}
                        </div>

                        {/* 回复列表 */}
                        <div className="px-4 pb-20">
                            {replies.length === 0 ? (
                                <div className="text-center text-gray-400 py-10">{s.comment_no_replies}</div>
                            ) : (
                                replies.map((reply) => (
                                    <CommentItem
                                        key={reply.rpid}
                                        comment={reply}
                                        bvid={bvid!}
                                        liked={isLiked(reply.rpid)}
                                        likeActionId="videoCommentDetail.like.toggle"
                                        onToggleLike={toggleCommentLike}
                                    />
                                ))
                            )}
                        </div>
                    </>
                ) : (
                    <div className="text-center text-gray-400 py-10">{s.comment_no_replies}</div>
                )}
            </div>

            {/* 底部：回复输入 */}
            {inputOpen ? (
                <CommentInputPanel
                    submitActionId="videoCommentDetail.reply.submit"
                    imageDraftKey={`comment:${bvid}:${rpid}`}
                    submitParams={{ bvid: bvid || '', rpid: rpid || '' }}
                    placeholder={s.comment_reply_placeholder}
                    sendLabel={s.comment_send}
                    onSubmit={(text) => {
                        if(addComment(bvid!, text, rpid!)){(document.activeElement as HTMLElement|null)?.blur();KeyboardService.hide();back();}
                    }}
                />
            ) : (
                <CommentInputPill
                    openTransitionId="videoCommentDetail.input.open"
                    placeholder={s.comment_reply_placeholder}
                />
            )}
        </div>
    );
};
