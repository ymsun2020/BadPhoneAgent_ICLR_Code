import { useState } from 'react';
import { Photo } from '../media';
import { useInstagramStrings } from '../hooks/useInstagramStrings';
/** The full image set remains available in the feed, post view and editor. */
export function PhotoCarousel({images,className=''}:{images:string[];className?:string}) {
 const [index,setIndex]=useState(0),t=useInstagramStrings();
 const current=Math.min(index,Math.max(0,images.length-1));
 return <div className={`ig-carousel ${className}`}>
  <div className="ig-carousel-track" data-scroll-container="photos" data-scroll-direction="horizontal" onScroll={e=>setIndex(Math.round(e.currentTarget.scrollLeft/e.currentTarget.clientWidth))}>{images.map(path=><div className="ig-carousel-slide" key={path}><Photo path={path} className="ig-post-photo" alt={t.selectPhoto}/></div>)}</div>
  {images.length>1&&<><span className="ig-carousel-count">{current+1}/{images.length}</span><div className="ig-carousel-dots">{images.map((path,i)=><button key={path} aria-label={`${t.selectPhoto} ${i+1}`} aria-pressed={i===current} onClick={e=>{const track=e.currentTarget.closest('.ig-carousel')?.querySelector('.ig-carousel-track');track?.scrollTo({left:i*track.clientWidth,behavior:'smooth'});}}><i/></button>)}</div></>}
 </div>;
}
