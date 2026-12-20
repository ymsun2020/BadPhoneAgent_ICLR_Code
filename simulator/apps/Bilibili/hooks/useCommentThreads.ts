import { useMemo } from 'react';
import type { BilibiliRuntimeComment, CommentReply } from '../types';
import { useBilibiliStore } from '../state';
import { useVideoComments } from './useData';

function splitRuntime(table: Record<string, BilibiliRuntimeComment>, bvid: string | undefined) {
    const roots: BilibiliRuntimeComment[] = [];
    const repliesByParent = new Map<string, BilibiliRuntimeComment[]>();
    if (bvid) {
        for (const c of Object.values(table)) {
            if (c.bvid !== bvid) continue;
            if (c.parentRpid) {
                const list = repliesByParent.get(c.parentRpid) || [];
                list.push(c);
                repliesByParent.set(c.parentRpid, list);
            } else {
                roots.push(c);
            }
        }
        for (const list of repliesByParent.values()) list.sort((a, b) => a.ctime - b.ctime);
        roots.sort((a, b) => b.ctime - a.ctime);
    }
    return { roots, repliesByParent };
}

/** 给根评论挂上运行时回复并累加 rcount */
function attachReplies(c: CommentReply, repliesByParent: Map<string, BilibiliRuntimeComment[]>): CommentReply {
    const extra = repliesByParent.get(c.rpid);
    if (!extra || extra.length === 0) return c;
    return {
        ...c,
        rcount: (c.rcount ?? 0) + extra.length,
        replies: [...(c.replies ?? []), ...extra],
    };
}

/** 视频页评论 Tab：自己新发的根评论（置顶）+ 静态评论 + 合并总数 */
export function useCommentThreads(bvid: string | undefined) {
    const staticAll = useVideoComments();
    const table = useBilibiliStore((s) => s.comments);

    return useMemo(() => {
        const staticData = bvid ? staticAll[bvid] : undefined;
        const { roots, repliesByParent } = splitRuntime(table, bvid);
        const myComments = roots.map((c) => attachReplies(c, repliesByParent));
        const staticComments = (staticData?.comments ?? []).map((c) => attachReplies(c, repliesByParent));
        const runtimeCount = roots.length + [...repliesByParent.values()].reduce((n, l) => n + l.length, 0);
        return {
            myComments,
            staticComments,
            count: (staticData?.count ?? 0) + runtimeCount,
        };
    }, [staticAll, table, bvid]);
}

/** 评论详情页（楼中楼）：根评论 + 全部可见回复 */
export function useCommentThread(bvid: string | undefined, rpid: string | undefined) {
    const staticAll = useVideoComments();
    const table = useBilibiliStore((s) => s.comments);

    return useMemo(() => {
        const staticData = bvid ? staticAll[bvid] : undefined;
        const { roots, repliesByParent } = splitRuntime(table, bvid);
        const root =
            (staticData?.comments ?? []).find((c) => c.rpid === rpid) ??
            roots.find((c) => c.rpid === rpid) ??
            null;
        const replies: CommentReply[] = [
            ...(root?.replies ?? []),
            ...(rpid ? repliesByParent.get(rpid) ?? [] : []),
        ];
        const rcount = root ? (root.rcount ?? 0) + (rpid ? (repliesByParent.get(rpid)?.length ?? 0) : 0) : 0;
        return { root, replies, rcount };
    }, [staticAll, table, bvid, rpid]);
}
