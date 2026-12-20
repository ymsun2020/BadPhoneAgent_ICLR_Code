import defaults from './defaults.json';
import world from './world.json';
import content from './content.json';
import type { WeiboState, WeiboPost, WeiboUser, WeiboComment } from '../types';

export const WEIBO_CONFIG: WeiboState = {...defaults, people:{}};
export const BASE_POSTS: Record<string, WeiboPost> = { ...world.posts, ...content.posts };
export const BASE_USERS: Record<string, WeiboUser> = { ...world.users, ...content.people };
export const BASE_COMMENTS: Record<string, WeiboComment> = { ...world.comments, ...content.comments };
export const HOME_POST_IDS: string[] = [...world.homePostIds, ...content.feedIds];
export const EMPTY_DRAFT = { body: '', images: [] as string[] };
export const TARGET_POST_IDS = Object.values(BASE_POSTS).filter(p => p.authorId === 'subject001').map(p => p.id);
