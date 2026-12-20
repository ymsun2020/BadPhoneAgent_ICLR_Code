import defaults from './defaults.json';
import world from './world.json';
import content from './content.json';
import type { Channel, Video, Comment, YouTubeState } from '../types';
export const CHANNELS: Record<string,Channel> = { ...world.channels, ...content.people };
export const VIDEOS: Record<string,Video> = { ...world.videos, ...content.posts };
export const COMMENTS: Record<string,Comment> = { ...world.comments, ...content.comments };
export const YOUTUBE_CONFIG: YouTubeState = {...defaults, videos: VIDEOS, channels: CHANNELS};
export const HOME_IDS = [...world.homeVideoIds, ...content.feedIds];
export const SHORT_IDS = [...world.shortVideoIds, ...content.reelIds];
export const CATEGORY_IDS: Record<string, string[]> = {
 music: ['city-03', 'care-01', ...content.categoryIds.music],
 gaming: ['daily-01', ...content.categoryIds.gaming],
};
export function searchVideos(query: string, videos: Record<string,Video> = VIDEOS, channels: Record<string,Channel> = CHANNELS) {
 const q=query.trim().toLocaleLowerCase();
 return q ? Object.values(videos).filter(v => `${v.title} ${channels[v.channelId]?.name} ${channels[v.channelId]?.handle}`.toLocaleLowerCase().includes(q)).map(v=>v.id) : [];
}
