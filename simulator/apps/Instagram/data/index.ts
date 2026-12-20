import defaults from './defaults.json';
import world from './world.json';
import content from './content.json';
import type { InstagramState, Person } from '../types';
export const INSTAGRAM_CONFIG: InstagramState = {
 ...defaults, posts: { ...defaults.posts, ...content.posts },
 comments: { ...defaults.comments, ...content.comments },
};
export const PEOPLE: Record<string, Person> = { ...world.users, ...content.people };
export const HOME_POST_IDS = [...world.homePostIds, ...content.feedIds];
export const REEL_POST_IDS = [...world.reelPostIds, ...content.reelIds];
