import defaults from './defaults.json';
import world from './world.json';
import content from './content.json';
import type { DouyinState, DouyinUser, DouyinVideo, DouyinComment, DouyinRoom, DouyinLiveMessage } from '../types';
export const DOUYIN_CONFIG: DouyinState = defaults;
export const BASE_USERS: Record<string, DouyinUser> = { ...world.users, ...content.people };
export const BASE_VIDEOS: Record<string, DouyinVideo> = { ...world.videos, ...content.posts };
export const BASE_COMMENTS: Record<string, DouyinComment> = { ...world.comments, ...content.comments };
export const LIVE_ROOMS: Record<string, DouyinRoom> = world.liveRooms;
export const BASE_LIVE_MESSAGES: Record<string, DouyinLiveMessage> = world.liveMessages;
export const HOME_VIDEO_IDS = [...world.homeVideoIds, ...content.feedIds];
export const TOPIC_VIDEO_IDS = world.topicVideoIds;
export const ROOM_IDS = world.roomIds;
export function allVideos(overlay: DouyinState['videos'] = {}) {
  return { ...BASE_VIDEOS, ...overlay };
}
export function searchVideoIds(query: string, overlay: DouyinState['videos'] = {}, user?: DouyinUser) {
  const q = query.trim().replace(/^#/, '').toLocaleLowerCase();
  return q ? Object.values(allVideos(overlay)).filter(v => `${v.caption} ${v.topic} ${v.authorId === user?.id ? user.nickname : BASE_USERS[v.authorId]?.nickname || ''}`.toLocaleLowerCase().includes(q)).map(v => v.id) : TOPIC_VIDEO_IDS;
}

export const FRIEND_USER_IDS = world.friendUserIds;
export function videoIdsForSource(source: string, user: DouyinState['user'], q = '', authorId = '', videoId = '', overlay: DouyinState['videos'] = {}): string[] {
  const videos = allVideos(overlay);
  const added = Object.values(overlay).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).map(v => v.id);
  const byAuthor = (ids: string[]) => [...added, ...Object.keys(BASE_VIDEOS)].filter(id => ids.includes(videos[id].authorId));
  switch (source) {
    case 'home': return [...added, ...HOME_VIDEO_IDS];
    case 'friends': return byAuthor(FRIEND_USER_IDS);
    case 'following': return byAuthor(user.followingUserIds);
    case 'search': return searchVideoIds(q, overlay, user);
    case 'profile': return byAuthor([authorId]);
    case 'works': return byAuthor([user.id]);
    case 'daily': return [];
    case 'liked': return user.likedVideoIds.filter(id => !!videos[id]);
    case 'saved': return user.savedVideoIds.filter(id => !!videos[id]);
    default: return videos[videoId] ? [videoId] : [];
  }
}
