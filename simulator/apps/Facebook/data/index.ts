import defaults from './defaults.json';
import content from './content.json';
import type {FacebookState} from '../types';
export const FACEBOOK_CONFIG = {
 ...defaults, people: { ...defaults.people, ...content.people },
 posts: { ...defaults.posts, ...content.posts }, comments: { ...defaults.comments, ...content.comments },
 postIds: [...defaults.postIds, ...content.postIds], feedIds: [...defaults.feedIds, ...content.feedIds],
 commentIds: [...defaults.commentIds, ...content.commentIds],
} as FacebookState;
