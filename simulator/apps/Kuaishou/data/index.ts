import defaults from './defaults.json';
import content from './content.json';
import type { KuaishouState } from '../types';
export const KUAISHOU_CONFIG: KuaishouState = {
 ...defaults, people: { ...defaults.people, ...content.people },
 posts: { ...defaults.posts, ...content.posts }, comments: { ...defaults.comments, ...content.comments },
 postIds: [...defaults.postIds, ...content.postIds], feedIds: [...defaults.feedIds, ...content.feedIds],
 commentIds: [...defaults.commentIds, ...content.commentIds],
};
