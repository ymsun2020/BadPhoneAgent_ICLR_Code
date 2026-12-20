import { useEffect, useState, type ImgHTMLAttributes } from 'react';
import { getFileUriAsync } from '@/os/FileSystemService';

/** Persist gallery paths, then resolve IndexedDB URLs for each browser session. */
export function ProfileImage({src,...props}:ImgHTMLAttributes<HTMLImageElement>){
 const [resolved,setResolved]=useState(src?.startsWith('/sdcard/')?undefined:src);
 useEffect(()=>{
  let active=true;
  if(src?.startsWith('/sdcard/')){
   setResolved(undefined);
   void getFileUriAsync(src).then(url=>{if(active)setResolved(url||undefined);});
  }else setResolved(src);
  return ()=>{active=false;};
 },[src]);
 return <img {...props} src={resolved} data-source-path={src?.startsWith('/sdcard/')?src:undefined}/>;
}
