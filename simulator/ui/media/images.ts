import { getMediaItem } from '@/os/MediaService';
export function isSendableImage(path: string): boolean {
 const item = getMediaItem(path);
 return !!item && item.type === 'image' && item.size > 0 && ['image/jpeg','image/png','image/webp','image/gif'].includes(item.mimeType);
}
export const validImages = (paths: string[]) => paths.length <= 9 && paths.every(isSendableImage);
