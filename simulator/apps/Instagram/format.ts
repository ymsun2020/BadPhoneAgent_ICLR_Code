import * as TimeService from '@/os/TimeService';
import { useLocale } from '@/os/locale';
/** Respect the simulator clock and the timestamp stored with each item. */
export function useInstagramFormat() {
 const locale=useLocale();
 return {
  number:(n:number)=>new Intl.NumberFormat(locale).format(n),
  time:(timestamp:number)=>{
   const seconds=Math.max(0,Math.floor((TimeService.now()-timestamp)/1000));
   if(seconds<60)return locale==='en'?'Just now':'刚刚';
   const [value,unit]=seconds<3600?[Math.floor(seconds/60),'minute']:seconds<86400?[Math.floor(seconds/3600),'hour']:[Math.floor(seconds/86400),'day'];
   if(seconds<604800)return new Intl.RelativeTimeFormat(locale,{numeric:'always',style:'short'}).format(-Number(value),unit as Intl.RelativeTimeFormatUnit);
   return new Intl.DateTimeFormat(locale,{month:'short',day:'numeric',...(new Date(timestamp).getFullYear()!==new Date(TimeService.now()).getFullYear()?{year:'numeric' as const}:{})}).format(timestamp);
  }
 };
}
// Local fixture engagement, separate from user likes. Unknown/new posts start at zero.
export const POST_LIKES:Record<string,number>={'ig-post-01':1284,'ig-post-02':386,'ig-post-03':2160,'ig-post-04':734,'ig-post-05':952,'ig-post-06':468,'ig-reel-01':3240,'ig-reel-02':1826};
