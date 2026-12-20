import { AsyncFsImage } from '@/os/components/AsyncFsImage';
import { CONTENT_IMAGES, CONTENT_VIDEOS } from '../Weibo/data/contentMedia';
import street from '../Weibo/assets/street.jpg';
import cafe from '../Weibo/assets/cafe.png';
import desk from '../Weibo/assets/desk.png';
import cat from '../Weibo/assets/cat.png';
import dinner from '../Weibo/assets/dinner.jpg';
import tram from '../Weibo/assets/tram.jpg';
import basketball from '../Weibo/assets/basketball.png';
import streetVideo from '../Weibo/assets/street.mp4';
import cafeVideo from '../Weibo/assets/cafe.mp4';
export const IMAGES: Record<string, string> = {...CONTENT_IMAGES, street, cafe, desk, cat, dinner, tram, basketball};
export const VIDEOS: Record<string, string> = {...CONTENT_VIDEOS, street: streetVideo, cafe: cafeVideo};
export function Photo({path, className = '', alt = ''}: {path: string; className?: string; alt?: string}) {
 return path.startsWith('/sdcard/') ? <AsyncFsImage path={path} className={className} alt={alt}/> : <img loading="lazy" decoding="async" src={IMAGES[path]} className={className} alt={alt}/>;
}
