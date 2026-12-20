import { createAppStoreWithActions } from '../../os/createAppStore';
import { now } from '../../os/TimeService';
import { newUuid } from '../../os/utils/uuid';
import { getForum, seedPosts, seedReplies, type Post, type Reply } from './data';
export type Draft = {
    title: string;
    body: string;
    images: string[];
    kind: string;
    topic: string;
    visibility: 'public' | 'followers';
    declaration: string;
};
export type ReplyDraft = {
    body: string;
    images: string[];
    parentId?: string;
};
export const emptyDraft = (): Draft => ({ title: '', body: '', images: [], kind: '帖子', topic: '', visibility: 'public', declaration: '' });
export const emptyReply = (): ReplyDraft => ({ body: '', images: [] });
type State = {
    user: {
        name: string;
        bio: string;
    };
    posts: Post[];
    replies: Reply[];
    drafts: Record<string, Draft>;
    replyDrafts: Record<string, ReplyDraft>;
    searchHistory: string[];
    followedForums: string[];
    followedAuthors: string[];
    likedPosts: string[];
    savedPosts: string[];
    signedForums: Record<string, string>;
    sorts: Record<string, string>;
};
type Actions = {
    search: (q: string) => void;
    clearHistory: () => void;
    setDraft: (id: string, patch: Partial<Draft>) => void;
    discardDraft: (id: string) => void;
    publishPost: (id: string) => string | null;
    setReplyDraft: (id: string, patch: Partial<ReplyDraft>) => void;
    sendReply: (id: string) => string | null;
    toggleForum: (id: string) => void;
    toggleAuthor: (name: string) => void;
    toggleLike: (id: string) => void;
    toggleSave: (id: string) => void;
    setSort: (id: string, value: string) => void;
    signForum: (id: string) => void;
    deletePost: (id: string) => void;
    updateProfile: (name: string, bio: string) => boolean;
};
const toggle = (list: string[], id: string) => list.includes(id) ? list.filter(x => x !== id) : [...list, id];
export const useTiebaStore = createAppStoreWithActions<State, Actions>('tieba', {
    user: { name: '远山来信', bio: '记录生活，分享兴趣' }, posts: seedPosts, replies: seedReplies, drafts: {}, replyDrafts: {}, searchHistory: ['人口吧', '英语吧', '考研吧'], followedForums: [], followedAuthors: [], likedPosts: [], savedPosts: [], signedForums: {}, sorts: {},
}, (set, get) => ({
    search: q => { const value = q.trim(); if (value)
        set(s => ({ searchHistory: [value, ...s.searchHistory.filter(x => x !== value)].slice(0, 15) })); }, clearHistory: () => set({ searchHistory: [] }),
    setDraft: (id, patch) => { if (getForum(id))
        set(s => ({ drafts: { ...s.drafts, [id]: { ...(s.drafts[id] ?? emptyDraft()), ...patch } } })); },
    discardDraft: id => set(s => ({ drafts: { ...s.drafts, [id]: emptyDraft() } })),
    publishPost: forumId => { const s = get(), draft = s.drafts[forumId]; if (!getForum(forumId) || !draft || (!draft.body.trim() && !draft.title.trim() && !draft.images.length))
        return null; const id = newUuid(), title = draft.title.trim() || Array.from(draft.body.trim()).slice(0, 31).join('') || '分享我的图片'; set({ posts: [{ id, forumId, author: s.user.name, title, body: draft.body.trim(), images: draft.images.slice(0, 9), kind: draft.kind, topic: draft.topic, visibility: draft.visibility, declaration: draft.declaration, createdAt: now(), likes: 0, owned: true }, ...s.posts], drafts: { ...s.drafts, [forumId]: emptyDraft() }, followedForums: s.followedForums.includes(forumId) ? s.followedForums : [...s.followedForums, forumId] }); return id; },
    setReplyDraft: (id, patch) => { if (get().posts.some(p => p.id === id))
        set(s => ({ replyDrafts: { ...s.replyDrafts, [id]: { ...(s.replyDrafts[id] ?? emptyReply()), ...patch } } })); },
    sendReply: postId => { const s = get(), draft = s.replyDrafts[postId]; if (!s.posts.some(p => p.id === postId) || !draft || (!draft.body.trim() && !draft.images.length) || draft.parentId && !s.replies.some(r => r.id === draft.parentId && r.postId === postId))
        return null; const id = newUuid(); set({ replies: [...s.replies, { id, postId, author: s.user.name, body: draft.body.trim(), images: draft.images.slice(0, 9), parentId: draft.parentId, createdAt: now(), owned: true }], replyDrafts: { ...s.replyDrafts, [postId]: emptyReply() } }); return id; },
    toggleForum: id => { if (getForum(id))
        set(s => ({ followedForums: toggle(s.followedForums, id) })); }, toggleAuthor: name => { if (name !== get().user.name)
        set(s => ({ followedAuthors: toggle(s.followedAuthors, name) })); },
    toggleLike: id => { if (get().posts.some(p => p.id === id))
        set(s => ({ likedPosts: toggle(s.likedPosts, id) })); }, toggleSave: id => { if (get().posts.some(p => p.id === id))
        set(s => ({ savedPosts: toggle(s.savedPosts, id) })); },
    setSort: (id, value) => { if (getForum(id) && ['热门', '最新', '精华', '视频'].includes(value))
        set(s => ({ sorts: { ...s.sorts, [id]: value } })); },
    signForum: id => { if (getForum(id))
        set(s => ({ signedForums: { ...s.signedForums, [id]: new Date(now()).toISOString().slice(0, 10) } })); },
    deletePost: id => { if (!get().posts.some(p => p.id === id && p.owned))
        return; set(s => ({ posts: s.posts.filter(p => p.id !== id), replies: s.replies.filter(r => r.postId !== id), likedPosts: s.likedPosts.filter(x => x !== id), savedPosts: s.savedPosts.filter(x => x !== id) })); },
    updateProfile: (name, bio) => { if (!name.trim() || Array.from(name).length > 20)
        return false; set({ user: { name: name.trim(), bio: bio.trim().slice(0, 100) } }); return true; },
}));
