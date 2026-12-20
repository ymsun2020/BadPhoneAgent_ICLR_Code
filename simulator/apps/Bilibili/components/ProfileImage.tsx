import React from 'react';
import { useUiCopy } from '../uiCopy';
import { AsyncFsImage } from '@/os/components/AsyncFsImage';

/** Keep picked photos as stable filesystem paths, including across reloads. */
export function ProfileImage({ path, className, alt }: { path: string; className?: string; alt?: string }) {
  const ui = useUiCopy();
  const label = alt ?? ui('头像');
  return path.startsWith('/sdcard/')
    ? <AsyncFsImage path={path} className={className} alt={label}/>
    : <img src={path} className={className} alt={label} referrerPolicy="no-referrer"/>;
}
