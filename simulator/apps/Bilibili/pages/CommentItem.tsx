import { useUiCopy } from '@/apps/Bilibili/uiCopy';
import { ImageStrip } from '@/ui/media/ImageAttachments';
import React, { useState } from 'react';
import { useLocale } from '../locale';
import type { CommentReply } from '../types';
import { useBilibiliGestures } from '../hooks/useBilibiliGestures';
import { useSystemTime } from '../../../os/useSystemTime';
import * as TimeService from '../../../os/TimeService';
import { IcLike, IcDislike, IcMore } from '../res/icons';

export const CommentItem: React.FC<{
    comment: CommentReply;
    bvid: string;
    liked: boolean;
    likeActionId: string;
    onToggleLike: (rpid: string) => void;
    /** true = 视频页评论列表：显示「回复」与「共N条回复 >」入口（跳评论详情页） */
    showRepliesEntry?: boolean;
}> = ({ comment, bvid, liked, likeActionId, onToggleLike, showRepliesEntry = false }) => {
  const ui = useUiCopy();
  const en = useLocale() === 'en';
    const [isExpanded, setIsExpanded] = useState(false);
    const { now } = useSystemTime();
    const { bindTap } = useBilibiliGestures();

    const formatCommentTime = (ctime: number) => {
        if (!ctime) return '';
        const current = now() / 1000;
        const diff = current - ctime;
        if (diff < 60) return ui('刚刚');
        if (diff < 3600) return en ? `${Math.floor(diff / 60)}m ago` : `${Math.floor(diff / 60)}分钟前`;
        if (diff < 86400) return en ? `${Math.floor(diff / 3600)}h ago` : `${Math.floor(diff / 3600)}小时前`;
        if (diff < 86400 * 30) return en ? `${Math.floor(diff / 86400)}d ago` : `${Math.floor(diff / 86400)}天前`;
        const date = TimeService.fromTimestamp(ctime * 1000);
        return `${date.getMonth() + 1}-${date.getDate()}`;
    };

    const showExpand = comment.message.length > 100;
    const displayMessage = isExpanded ? comment.message : comment.message.slice(0, 100);
    const likeCount = (comment.like || 0) + (liked ? 1 : 0);

    return (
        <div className="flex gap-3 mb-6">
            <div
                className="w-9 h-9 rounded-full overflow-hidden flex-shrink-0 border border-gray-100 mt-1 relative cursor-pointer active:opacity-80 transition-opacity"
                {...bindTap('user.open', { params: { mid: comment.mid }, stopPropagation: true })}
            >
                <img src={comment.avatar} className="w-full h-full object-cover" referrerPolicy="no-referrer" loading="lazy" />
                {comment.vip && (
                    <div className="absolute bottom-0 right-0 bg-app-primary text-white text-[8px] px-0.5 rounded-full border border-white">{ui("大")}</div>
                )}
            </div>

            <div className="flex-1 min-w-0">
                <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                        <span
                            className="text-[13px] font-medium text-gray-500 cursor-pointer active:opacity-60"
                            {...bindTap('user.open', { params: { mid: comment.mid }, stopPropagation: true })}
                        >
                            {comment.uname}
                        </span>
                        <span className="text-[9px] bg-app-primary text-white px-1 rounded-sm">LV{comment.level}</span>
                    </div>

                    <div className="text-[15px] text-app-text leading-normal mt-1">
                        {displayMessage}<ImageStrip images={comment.images}/>
                        {showExpand && !isExpanded && (
                            <>...<span onClick={() => setIsExpanded(true)} className="text-[#00A1D6] ml-1 text-sm cursor-pointer">{ui("展开")}</span></>
                        )}
                        {showExpand && isExpanded && (
                            <span onClick={() => setIsExpanded(false)} className="text-[#00A1D6] ml-1 text-sm cursor-pointer"> {ui("收起")}</span>
                        )}
                    </div>

                    <div className="flex items-center gap-4 text-xs text-gray-400 mt-2">
                        <span>{formatCommentTime(comment.ctime)} {comment.location?.replace(/^IP属地[:：]\s*/, '')}</span>
                        {showRepliesEntry ? (
                            <span
                                className="cursor-pointer active:opacity-60"
                                {...bindTap('video.comment.detail.open', {
                                    params: { bvid, rpid: comment.rpid },
                                    stopPropagation: true,
                                })}
                            >
                                {ui("回复")}</span>
                        ) : (
                            <span>{ui("回复")}</span>
                        )}
                        <div className="flex items-center gap-4 ml-auto">
                            <div
                                className={`flex items-center gap-1 cursor-pointer active:opacity-60 ${liked ? 'text-app-primary' : ''}`}
                                {...bindTap(
                                    { kind: 'action', id: likeActionId },
                                    {
                                        params: { rpid: comment.rpid },
                                        onTrigger: () => onToggleLike(comment.rpid),
                                        stopPropagation: true,
                                    },
                                )}
                            >
                                <IcLike size={14} fill={liked ? 'currentColor' : 'none'} />
                                <span>{likeCount}</span>
                            </div>
                            <IcDislike size={14} />
                            <IcMore size={14} className="rotate-90" />
                        </div>
                    </div>

                    {showRepliesEntry && (comment.rcount ?? 0) > 0 && (
                        <div
                            className="mt-3 bg-gray-50 rounded-lg px-3 py-2 cursor-pointer active:opacity-70"
                            {...bindTap('video.comment.detail.open', { params: { bvid, rpid: comment.rpid } })}
                        >
                            {comment.replies && comment.replies.length > 0 && (
                                <div className="text-[13px] text-app-text mb-2">
                                    <span
                                        className="text-[#00A1D6] mr-1 cursor-pointer active:opacity-60"
                                        {...bindTap('user.open', { params: { mid: comment.replies![0].mid }, stopPropagation: true })}
                                    >
                                        {comment.replies[0].uname}
                                    </span>
                                    {comment.replies[0].message.slice(0, 50)}{comment.replies[0].message.length > 50 ? '...' : ''}
                                </div>
                            )}
                            <div className="text-xs text-[#00A1D6] font-medium">
                                {ui("共")}{comment.rcount ?? 0}{ui("条回复 &gt;")}</div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
