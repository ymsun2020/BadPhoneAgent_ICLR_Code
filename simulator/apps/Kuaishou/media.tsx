import catVideo from '../Weibo/assets/cat.mp4';
import basketballVideo from '../Weibo/assets/basketball.mp4';
import dinnerVideo from '../Weibo/assets/dinner.mp4';
import tramVideo from '../Weibo/assets/tram.mp4';
import { useEffect, useState } from 'react';
import * as FileSystem from '@/os/FileSystemService';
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
export const VIDEOS: Record<string, string> = {...CONTENT_VIDEOS, street: streetVideo, cafe: cafeVideo,tram:tramVideo,dinner:dinnerVideo,basketball:basketballVideo,cat:catVideo};
export function Photo({path, className = '', alt = ''}: {path: string; className?: string; alt?: string}) {
 return path.startsWith('/sdcard/') ? <AsyncFsImage path={path} className={className} alt={alt}/> : <img loading="lazy" decoding="async" src={IMAGES[path]} className={className} alt={alt}/>;
}
export function Clip({path,paused=false,className=''}:{path:string;paused?:boolean;className?:string}) {
 const [src,setSrc]=useState(VIDEOS[path]||FileSystem.getFileUri(path)||'');
 useEffect(()=>{let live=true;const local=VIDEOS[path]||FileSystem.getFileUri(path);if(local)setSrc(local);else FileSystem.getFileUriAsync(path).then(uri=>{if(live)setSrc(uri||'');});return()=>{live=false;};},[path]);
 return <video className={className} src={src} ref={el=>{if(el){if(paused)el.pause();else void el.play().catch(()=>{});}}} autoPlay={!paused} loop muted playsInline preload="metadata"/>;
}
