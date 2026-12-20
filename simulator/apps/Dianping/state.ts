import { createAppStoreWithActions } from '../../os/createAppStore';
import { now } from '../../os/TimeService';
import { findShop, shops, type Note } from './data';

export type Review = { id: string; shopId: string; author: string; text: string; rating: number; anonymous: boolean; images: string[]; createdAt: number; owned: boolean };
export type ReviewDraft = { text: string; rating: number; anonymous: boolean; images: string[] };
export type Comment = { id: string; targetId: string; author: string; text: string; createdAt: number };
export const emptyReviewDraft = (): ReviewDraft => ({ text: '', rating: 0, anonymous: false, images: [] });
export type NoteDraft = { title: string; body: string; images: string[]; shopId: string };
export type PublishedNote = Note & { images: string[]; createdAt: number };
const emptyNoteDraft = (): NoteDraft => ({ title: '', body: '', images: [], shopId: '' });
type State = {
  publishedNotes: PublishedNote[];
  noteDraft: NoteDraft;
  user: { name: string; bio: string; gender: string; city: string; avatar?: string; cover?: string };
  nicknameEditingAvailable: boolean;
  searchHistory: string[];
  favorites: string[];
  likedNotes: string[];
  savedNotes: string[];
  helpfulReviews: string[];
  followedAuthors: string[];
  visits: string[];
  checkIns: string[];
  reviewDrafts: Record<string, ReviewDraft>;
  commentDrafts: Record<string, string>;
  reviews: Review[];
  comments: Comment[];
};
type Actions = {
  setNoteDraft: (patch: Partial<NoteDraft>) => void; publishNote: () => string | null; deleteNote: (id: string) => void;
  addSearch: (query: string) => void; clearSearch: () => void;
  toggleFavorite: (id: string) => void; toggleLike: (id: string) => void; toggleSaveNote: (id: string) => void;
  toggleHelpful: (id: string) => void; toggleFollow: (author: string) => void;
  visit: (id: string) => void; checkIn: (id: string) => void;
  updateProfile: (patch: Partial<State['user']>) => boolean;
  setReviewDraft: (id: string, patch: Partial<ReviewDraft>) => void; publishReview: (id: string) => string | null;
  setCommentDraft: (id: string, text: string) => void; sendComment: (id: string) => boolean;
};
const toggle = (items: string[], id: string) => items.includes(id) ? items.filter(item => item !== id) : [...items, id];
export const useDianpingStore = createAppStoreWithActions<State, Actions>('dianping', {
  publishedNotes: [], noteDraft: emptyNoteDraft(),
  user: { name: '点评用户', bio: '', gender: '不展示', city: '上海' }, nicknameEditingAvailable: false,
  searchHistory: ['上海五角场合生汇', '很久以前羊肉串', 'bluefrog蓝蛙'], favorites: [], likedNotes: [], savedNotes: [], helpfulReviews: [], followedAuthors: [], visits: [], checkIns: [], reviewDrafts: {}, commentDrafts: {}, comments: [],
  reviews: shops.map((shop, index) => ({ id: `review-${shop.id}`, shopId: shop.id, author: ['周末食记', '城市散步', '认真吃饭'][index % 3], text: '位置比较好找，和朋友一起过来吃饭。环境整洁，菜品选择也比较丰富。记录这次用餐体验，供大家参考。', rating: 4, anonymous: false, images: [shop.image], createdAt: 0, owned: false })),
}, (set, get) => ({
  setNoteDraft: patch => set(s => ({ noteDraft: { ...s.noteDraft, ...patch } })),
  publishNote: () => {
    const {noteDraft: draft, user, publishedNotes} = get();
    if (!draft.title.trim() || !draft.body.trim() || !draft.images.length || (draft.shopId && !findShop(draft.shopId))) return null;
    const id = `note-${now()}-${publishedNotes.length}`;
    set({ publishedNotes: [{ id, author: user.name, title: draft.title.trim().slice(0, 30), body: draft.body.trim().slice(0, 5000), image: draft.images[0], images: draft.images.slice(0, 9), shopId: draft.shopId, likes: 0, createdAt: now() }, ...publishedNotes], noteDraft: emptyNoteDraft() });
    return id;
  },
  deleteNote: id => { if (!get().publishedNotes.some(n => n.id === id)) return; set(s => ({ publishedNotes: s.publishedNotes.filter(n => n.id !== id), likedNotes: s.likedNotes.filter(n => n !== id), savedNotes: s.savedNotes.filter(n => n !== id), comments: s.comments.filter(c => c.targetId !== id) })); },
  addSearch: query => { const value = query.trim(); if (value) set(s => ({ searchHistory: [value, ...s.searchHistory.filter(item => item !== value)].slice(0, 12) })); },
  clearSearch: () => set({ searchHistory: [] }),
  toggleFavorite: id => { if (findShop(id)) set(s => ({ favorites: toggle(s.favorites, id) })); },
  toggleLike: id => set(s => ({ likedNotes: toggle(s.likedNotes, id) })),
  toggleSaveNote: id => set(s => ({ savedNotes: toggle(s.savedNotes, id) })),
  toggleHelpful: id => set(s => ({ helpfulReviews: toggle(s.helpfulReviews, id) })),
  toggleFollow: author => set(s => ({ followedAuthors: toggle(s.followedAuthors, author) })),
  visit: id => { if (findShop(id)) set(s => ({ visits: [id, ...s.visits.filter(item => item !== id)].slice(0, 30) })); },
  checkIn: id => { if (findShop(id) && !get().checkIns.includes(id)) set(s => ({ checkIns: [...s.checkIns, id] })); },
  updateProfile: patch => {
    if (patch.name !== undefined && (!get().nicknameEditingAvailable || !patch.name.trim() || patch.name.length > 20)) return false;
    set(s => ({ user: { ...s.user, ...patch, ...(patch.name !== undefined ? { name: patch.name.trim() } : {}) } })); return true;
  },
  setReviewDraft: (id, patch) => set(s => ({ reviewDrafts: { ...s.reviewDrafts, [id]: { ...(s.reviewDrafts[id] ?? emptyReviewDraft()), ...patch } } })),
  publishReview: id => {
    const draft = get().reviewDrafts[id];
    if (!findShop(id) || !draft?.text.trim() || !Number.isInteger(draft.rating) || draft.rating < 1 || draft.rating > 5) return null;
    const reviewId = `own-${now()}-${get().reviews.length}`;
    set(s => ({ reviews: [{ ...draft, id: reviewId, shopId: id, author: draft.anonymous ? '匿名用户' : s.user.name, text: draft.text.trim(), createdAt: now(), owned: true }, ...s.reviews], reviewDrafts: { ...s.reviewDrafts, [id]: emptyReviewDraft() } }));
    return reviewId;
  },
  setCommentDraft: (id, text) => set(s => ({ commentDrafts: { ...s.commentDrafts, [id]: text } })),
  sendComment: id => {
    const text = get().commentDrafts[id]?.trim(); if (!text) return false;
    set(s => ({ comments: [...s.comments, { id: `comment-${now()}-${s.comments.length}`, targetId: id, author: s.user.name, text, createdAt: now() }], commentDrafts: { ...s.commentDrafts, [id]: '' } })); return true;
  },
}));
