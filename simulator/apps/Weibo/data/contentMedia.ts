import { resolveCdnUrl } from '@/os/utils/cdn';
import media from './contentMedia.json';

// Shared by the six replicas, just like the original Weibo sample media.
// Resolving these aliases does not request media bytes.
export const CONTENT_IMAGES: Record<string, string> = Object.fromEntries(
  Object.entries(media.images).map(([id, path]) => [id, resolveCdnUrl(path)]),
);
export const CONTENT_VIDEOS: Record<string, string> = Object.fromEntries(
  Object.entries(media.videos).map(([id, path]) => [id, resolveCdnUrl(path)]),
);
