import { getLocale } from '@/os/locale';
import { fromTimestamp, parseToTimestamp } from '@/os/TimeService';
import { formatXTime } from './formatTime';

/** Localize structured metadata at render time; never rewrite stored post/user content. */
export function formatXCount(value: number | undefined): string {
  const count = value ?? 0;
  return getLocale() === 'en'
    ? new Intl.NumberFormat('en-US', {notation:count>=1000?'compact':'standard',maximumFractionDigits:1}).format(count)
    : String(count);
}
export function formatXJoinedDate(value: string): string {
  const timestamp=parseToTimestamp(value);
  if(!timestamp)return value;
  const en=getLocale()==='en';
  const date=new Intl.DateTimeFormat(en?'en-US':'zh-CN',{year:'numeric',month:'long'}).format(fromTimestamp(timestamp));
  return en?`Joined ${date}`:`${date}加入`;
}
export function formatXDisplayTime(value: string): string {
  const dateTime=value.match(/^(\d{4})年(\d{1,2})月(\d{1,2})日\s+(\d{1,2}:\d{2})$/);
  if(dateTime&&getLocale()==='en')return `${dateTime[2]}/${dateTime[3]}/${dateTime[1]} ${dateTime[4]}`;
  return formatXTime(value);
}
export function formatXTrendMetadata(value: string | undefined): string {
  if(!value)return '';
  if(getLocale()!=='en')return value;
  return value.replace(/美国\s*的趋势/g,'Trending in United States')
    .replace(/^趋势\s+/,'Trending with ').replace(/、/g,', ')
    .replace(/^(\d[\d,.]*)\s*条帖子$/, '$1 posts');
}
