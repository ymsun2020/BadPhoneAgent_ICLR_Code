import { AsyncFsImage } from '@/os/components/AsyncFsImage';
import street from '../Weibo/assets/street.jpg';
import cafe from '../Weibo/assets/cafe.png';
import desk from '../Weibo/assets/desk.png';
import cat from '../Weibo/assets/cat.png';
import dinner from '../Weibo/assets/dinner.jpg';
import tram from '../Weibo/assets/tram.jpg';
import basketball from '../Weibo/assets/basketball.png';
import streetVideo from '../Weibo/assets/street.mp4';
import cafeVideo from '../Weibo/assets/cafe.mp4';
export const IMAGES: Record<string, string> = {street, cafe, desk, cat, dinner, tram, basketball};
export const VIDEOS: Record<string, string> = {street: streetVideo, cafe: cafeVideo};
export function Photo({path, className = '', alt = ''}: {path: string; className?: string; alt?: string}) {
 return IMAGES[path] ? <img src={IMAGES[path]} className={className} alt={alt}/> : <AsyncFsImage path={path} className={className} alt={alt}/>;
}
