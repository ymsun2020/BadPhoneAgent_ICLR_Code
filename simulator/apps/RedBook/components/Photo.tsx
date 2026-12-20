import type { ImgHTMLAttributes } from 'react';
import { AsyncFsImage } from '@/os/components/AsyncFsImage';

/** Both repository URLs and MediaProvider paths occur in existing note records. */
export function Photo({src = '', ...props}: ImgHTMLAttributes<HTMLImageElement>) {
  return src.startsWith('/sdcard/')
    ? <AsyncFsImage key={src} path={src} className={props.className} alt={props.alt}/>
    : <img src={src} {...props}/>;
}
