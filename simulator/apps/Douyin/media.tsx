import { useEffect, useRef, useState } from 'react';
import { AsyncFsImage } from '@/os/components/AsyncFsImage';
import * as FileSystem from '@/os/FileSystemService';
import { IMAGES, VIDEOS } from './components';
import { useDouyinStrings } from './hooks/useDouyinStrings';
import type { DouyinVideo } from './types';

export function WorkPhoto({ path, alt = '' }: { path: string; alt?: string }) {
  return path.startsWith('/') ? <AsyncFsImage path={path} alt={alt}/> : <img src={IMAGES[path]} alt={alt} loading="lazy"/>;
}
export function WorkClip({ video, active = false, className = '', lazy = false, load = active }: { video: Pick<DouyinVideo, 'media'>; active?: boolean; className?: string; lazy?: boolean; load?: boolean }) {
  const [src, setSrc] = useState(VIDEOS[video.media] || FileSystem.getFileUri(video.media) || '');
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    let mounted = true;
    const local = VIDEOS[video.media] || FileSystem.getFileUri(video.media);
    setSrc(local || '');
    if (!local) void FileSystem.getFileUriAsync(video.media).then(uri => { if (mounted) setSrc(uri || ''); });
    return () => { mounted = false; };
  }, [video.media]);
  useEffect(() => { if (active) void ref.current?.play().catch(() => {}); else ref.current?.pause(); }, [active, src]);
  return <video ref={ref} src={!lazy || load ? src || undefined : undefined} poster={IMAGES[video.media]} className={className} muted loop playsInline preload={lazy && !load ? 'none' : active ? 'auto' : 'metadata'}/>;
}
export function WorkCover({ video }: { video: DouyinVideo }) {
  return video.kind === 'image' ? <WorkPhoto path={video.images?.[0] || video.media} alt={video.caption}/>
    : IMAGES[video.media] ? <img src={IMAGES[video.media]} alt={video.caption} loading="lazy"/> : <WorkClip video={video}/>;
}
export function PhotoWork({ images }: { images: string[] }) {
  const [index, setIndex] = useState(0), scroll = useRef<HTMLDivElement>(null), t = useDouyinStrings();
  const show = (next: number) => scroll.current?.scrollTo({ left: next * scroll.current.clientWidth, behavior: 'smooth' });
  return <div className="dy-photo-work">
    <div className="dy-photo-slides" ref={scroll} data-scroll-container="photos" data-scroll-direction="horizontal"
      onScroll={e => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
      {images.map(path => <div key={path}><WorkPhoto path={path} alt={t.photos}/></div>)}
    </div>
    {images.length > 1 && <><span className="dy-photo-count">{index + 1}/{images.length}</span>
      <div className="dy-photo-dots">{images.map((path, i) => <button key={path} aria-label={`${t.photos} ${i + 1}`} aria-pressed={index === i} onClick={() => show(i)}/>)}</div>
      {index > 0 && <button className="dy-photo-previous" aria-label={t.previousPhoto} onClick={() => show(index - 1)}>‹</button>}
      {index < images.length - 1 && <button className="dy-photo-next" aria-label={t.nextPhoto} onClick={() => show(index + 1)}>›</button>}
    </>}
  </div>;
}
