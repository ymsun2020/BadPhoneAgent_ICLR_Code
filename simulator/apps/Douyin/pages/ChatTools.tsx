import { useEffect, useState } from 'react';
import { BackDispatcher } from '@/os/BackDispatcher';
import { useLocale } from '@/os/locale';
import { useDouyinStore } from '../state';
import './Tools.css';
export function ChatTools({userId,title,settings=false,onClose}:{userId:string;title:string;settings?:boolean;onClose:()=>void}){
 const s=useDouyinStore(),zh=useLocale()!=='en';const [confirm,setConfirm]=useState(false),[cleared,setCleared]=useState(false);
 useEffect(()=>BackDispatcher.register('douyin.chat.tools.notice',()=>{if(window.__OS__?.state.activeAppId!=='douyin')return false;if(confirm)setConfirm(false);else onClose();return true;},225),[confirm,onClose]);
 return <div className="dy-tool-scrim" onClick={onClose}><section className="dy-tool-sheet" role="dialog" aria-modal="true" aria-label={title} onClick={e=>e.stopPropagation()}><header><strong>{title}</strong><button onClick={onClose}>{zh?'关闭':'Close'}</button></header>{settings?<><button role="switch" aria-checked={!!s.chatMuted?.[userId]} className="dy-tool-row" onClick={()=>s.setChatMuted(userId,!s.chatMuted?.[userId])}>{zh?'消息免打扰':'Mute notifications'}<span>{s.chatMuted?.[userId]?'✓':'○'}</span></button><button className="dy-tool-row" onClick={()=>{setConfirm(true);setCleared(false);}}>{zh?'清空聊天记录':'Clear chat history'}</button>{confirm&&<><p>{zh?'确认清空此会话的全部消息？草稿将保留。':'Clear all messages in this chat? Your draft will be kept.'}</p><button className="dy-send" data-action="douyin.chat.clear" onClick={()=>{s.clearChatMessages(userId);setConfirm(false);setCleared(true);}}>{zh?'确认清空':'Confirm clear'}</button></>}{cleared&&<p role="status">{zh?'聊天记录已清空':'Chat history cleared'}</p>}</>:<><p>{zh?"该功能暂不可用，你可以继续发送文字和图片。":"This feature is unavailable. You can send text and photos."}</p><button className="dy-tool-row" onClick={onClose}>{zh?'知道了':'OK'}</button></>}</section></div>;
}
