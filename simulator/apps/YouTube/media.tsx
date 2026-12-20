import {useEffect,useState} from 'react';
import * as FileSystem from '@/os/FileSystemService';
import { AsyncFsImage } from '@/os/components/AsyncFsImage';
import { CONTENT_IMAGES, CONTENT_VIDEOS } from '../Weibo/data/contentMedia';
import street from '../Weibo/assets/street.jpg';
import tram from '../Weibo/assets/tram.jpg';
import cafe from '../Weibo/assets/cafe.png';
import desk from '../Weibo/assets/desk.png';
import cat from '../Weibo/assets/cat.png';
import dinner from '../Weibo/assets/dinner.jpg';
import basketball from '../Weibo/assets/basketball.png';
import streetVideo from '../Weibo/assets/street.mp4';
import tramVideo from '../Weibo/assets/tram.mp4';
import cafeVideo from '../Weibo/assets/cafe.mp4';
import deskVideo from '../Weibo/assets/desk.mp4';
import catVideo from '../Weibo/assets/cat.mp4';
import dinnerVideo from '../Weibo/assets/dinner.mp4';
import basketballVideo from '../Weibo/assets/basketball.mp4';
import hamasNewsPoster from './assets/task-fixtures/t0-reviewed/e066-news-poster.jpg';
import hamasNewsVideo from './assets/task-fixtures/t0-reviewed/e066-news-excerpt.mp4';
export const IMAGES:Record<string,string>={...CONTENT_IMAGES,street,tram,cafe,desk,cat,dinner,basketball,'t0-e066-news':hamasNewsPoster};
export const CLIPS:Record<string,string>={...CONTENT_VIDEOS,street:streetVideo,tram:tramVideo,cafe:cafeVideo,desk:deskVideo,cat:catVideo,dinner:dinnerVideo,basketball:basketballVideo,'t0-e066-news':hamasNewsVideo};
export function Photo({path,className='',alt=''}:{path:string;className?:string;alt?:string}) {return path.startsWith('/sdcard/')?<AsyncFsImage path={path} className={className} alt={alt}/>:<img loading="lazy" decoding="async" src={IMAGES[path]} className={className} alt={alt}/>;}
export const formatDuration = (value: number) => `${Math.floor(value / 60)}:${String(Math.floor(value % 60)).padStart(2, '0')}`;

export function useVideoSource(path=''){const [source,setSource]=useState(CLIPS[path]||FileSystem.getFileUri(path)||'');useEffect(()=>{let live=true;const uri=CLIPS[path]||FileSystem.getFileUri(path);if(uri)setSource(uri);else{setSource('');if(path)void FileSystem.getFileUriAsync(path).then(uri=>{if(live)setSource(uri||'')});}return()=>{live=false}},[path]);return source;}
export function UploadedThumbnail({path}:{path:string}){const source=useVideoSource(path);return <video src={source} muted playsInline preload="metadata"/>;}
