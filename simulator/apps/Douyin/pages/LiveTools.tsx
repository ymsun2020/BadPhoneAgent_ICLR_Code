import { useEffect, useState } from 'react';
import { BackDispatcher } from '@/os/BackDispatcher';
import { ClipboardService } from '@/os/ClipboardService';
import { useLocale } from '@/os/locale';
import { useDouyinStore, LIVE_GIFTS } from '../state';
import { LIVE_ROOMS } from '../data';
import { Avatar, useUsers } from '../components';
import './Tools.css';

export function LiveTools({roomId,mode,onClose}:{roomId:string;mode:'gift'|'share';onClose:()=>void}){
 const s=useDouyinStore(),users=useUsers(),zh=useLocale()!=='en';const [giftId,setGiftId]=useState('heart'),[quantity,setQuantity]=useState(1),[status,setStatus]=useState('');
 useEffect(()=>BackDispatcher.register('douyin.live.tools',()=>{if(window.__OS__?.state.activeAppId!=='douyin')return false;onClose();return true;},225),[onClose]);
 const gift=LIVE_GIFTS.find(item=>item.id===giftId)!,balance=s.liveCoins??100;
 const title=mode==='gift'?(zh?'礼物':'Gifts'):(zh?'分享直播':'Share live room');
 return <div className="dy-tool-scrim" onClick={onClose}><section className="dy-tool-sheet" role="dialog" aria-modal="true" aria-label={title} onClick={e=>e.stopPropagation()}><header><strong>{title}</strong><button onClick={onClose}>{zh?'关闭':'Close'}</button></header>{mode==='gift'?<><p className="dy-tool-note">{zh?`抖币：${balance}`:`Coins: ${balance}`}</p><div className="dy-gift-grid">{LIVE_GIFTS.map(item=><button key={item.id} aria-pressed={giftId===item.id} onClick={()=>{setGiftId(item.id);setStatus('');}}><span>{item.emoji}</span><strong>{zh?item.name:item.nameEn}</strong><small>{item.cost} {zh?'抖币':'coins'}</small></button>)}</div><div className="dy-gift-send"><label>{zh?'数量':'Quantity'}<input type="number" aria-label={zh?'礼物数量':'Gift quantity'} min="1" max="99" value={quantity} onChange={e=>{setQuantity(Number(e.target.value));setStatus('');}}/></label><span>{gift.cost*quantity} {zh?'抖币':'coins'}</span><button className="dy-send" disabled={!Number.isInteger(quantity)||quantity<1||quantity>99||quantity*gift.cost>balance} data-action="douyin.live.gift.send" onClick={()=>{if(s.sendLiveGift(roomId,giftId,quantity))setStatus(zh?'已送出':'Sent');}}>{zh?'赠送':'Send'}</button></div>{quantity*gift.cost>balance&&<p role="alert">{zh?"抖币不足":"Not enough coins."}</p>}<details><summary>{zh?'赠送记录':'Gift history'}</summary>{(s.liveGifts||[]).filter(g=>g.roomId===roomId).slice().reverse().map(record=><p key={record.id}>{LIVE_GIFTS.find(g=>g.id===record.giftId)?.emoji} ×{record.quantity}　−{record.cost}</p>)}</details></>:<><div className="dy-share-friends">{s.user.followingUserIds.filter(id=>!!users[id]&&id!==s.user.id).map(id=><button key={id} aria-label={`${zh?'分享给':'Share to'} ${users[id].nickname}`} onClick={()=>{if(s.shareLive(roomId,id))setStatus(zh?`已分享给 ${users[id].nickname}`:`Shared with ${users[id].nickname}`);}}><Avatar user={users[id]}/><small>{users[id].nickname}</small></button>)}</div><button className="dy-tool-row" data-action="douyin.live.copy" onClick={()=>{ClipboardService.copyText(`${LIVE_ROOMS[roomId].title}\ndouyin://live/${encodeURIComponent(roomId)}`,'douyin');setStatus(zh?'链接已复制':'Link copied');}}>{zh?'复制链接':'Copy link'}</button></>}{status&&<p role="status">{status}</p>}</section></div>;
}
