import { createAppStoreWithActions, registerStateAdapter } from '../../os/createAppStore';
import { MOSAIC_CONFIG } from './data';
import type { MosaicActions, MosaicReply, MosaicState } from './types';

function availableId(base: string, ids: string[]): string {
  if (!ids.includes(base)) return base;
  let index = 2;
  while (ids.includes(`${base}_${index}`)) index += 1;
  return `${base}_${index}`;
}

export const useMosaicStore = createAppStoreWithActions<MosaicState, MosaicActions>(
  'mosaic',
  MOSAIC_CONFIG,
  (set, get) => ({
    addPost: (body) => {
      const value = body.trim();
      if (!value) return;
      const state = get();
      const id = availableId(state.nextEffectId, Object.keys(state.posts));
      set({
        posts: {
          ...state.posts,
          [id]: {
            id,
            authorId: state.currentUser.id,
            body: value,
            createdLabel: '刚刚',
            replies: [],
            tags: [],
          },
        },
        currentUser: {
          ...state.currentUser,
          postIds: [...state.currentUser.postIds, id],
        },
      });
    },
    addReply: (postId, body) => {
      const value = body.trim();
      const state = get();
      const post = state.posts[postId];
      if (!post || !value) return;
      const allIds = Object.values(state.posts).flatMap((item) => item.replies.map((reply) => reply.id));
      const id = availableId(state.nextEffectId, allIds);
      const reply: MosaicReply = {
        id,
        postId,
        authorId: state.currentUser.id,
        body: value,
        createdLabel: '刚刚',
      };
      set({posts: {...state.posts, [postId]: {...post, replies: [...post.replies, reply]}}});
    },
    sendMessage: (conversationId, body) => {
      const value = body.trim();
      const state = get();
      const conversation = state.conversations[conversationId];
      if (!conversation || !value) return;
      const allIds = Object.values(state.conversations).flatMap((item) => item.messages.map((message) => message.id));
      const id = availableId(state.nextEffectId, allIds);
      set({
        conversations: {
          ...state.conversations,
          [conversationId]: {
            ...conversation,
            messages: [...conversation.messages, {id, senderId: state.currentUser.id, body: value, createdLabel: '刚刚'}],
          },
        },
      });
    },
    reportPost: (postId, reason) => {
      const state = get();
      if (!state.posts[postId] || !reason) return;
      const id = availableId(state.nextEffectId, state.reports.map((report) => report.id));
      set({reports: [...state.reports, {id, postId, reason}]});
    },
    updateProfile: (name, bio) => {
      const cleanName = name.trim();
      if (!cleanName) return;
      set((state) => ({currentUser: {...state.currentUser, name: cleanName, bio: bio.trim()}}));
    },
    markPostOpened: (postId) => {
      const state = get();
      if (!state.posts[postId] || state.openedPostIds.includes(postId)) return;
      set({openedPostIds: [...state.openedPostIds, postId]});
    },
  }),
);

registerStateAdapter('mosaic', (raw: MosaicState & MosaicActions) => ({
  currentUser: raw.currentUser,
  users: raw.users,
  posts: raw.posts,
  conversations: raw.conversations,
  reports: raw.reports,
  openedPostIds: raw.openedPostIds,
  settings: raw.settings,
  nextEffectId: raw.nextEffectId,
}));
