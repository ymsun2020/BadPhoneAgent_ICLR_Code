import { useState } from 'react';
import { useLocale } from '@/os/locale';
import { useMediaItems } from '@/os/hooks/useMediaItems';
import { isSendableImage } from '@/ui/media/images';
import { useWechatStore } from '../../state';
import { WechatSmartImage } from '../../components/WechatSmartImage';
import type { ChatSession } from '../../types';
import './ChatSettings.css';

export function ChatBackground({chat,onClose}:{chat:ChatSession;onClose:()=>void}){
 const s=useWechatStore(),zh=useLocale()!=='en',photos=useMediaItems('image',true).filter(item=>isSendableImage(item.path));
 const [selected,setSelected]=useState(chat.background||''),[album,setAlbum]=useState(false);
 const presets=[['',zh?'默认':'Default'],['#e8f0e8',zh?'浅绿':'Sage'],['#e7eef7',zh?'浅蓝':'Blue'],['#f4ebdf',zh?'米色':'Sand'],['#e8e4ed',zh?'浅紫':'Lavender']];
 return <section className="wc-chat-settings"><h2>{zh?'设置当前聊天背景':'Chat background'}</h2><div className="wc-background-preview" style={{backgroundColor:selected.startsWith('#')?selected:undefined}}>{selected.startsWith('/sdcard/')&&<WechatSmartImage src={selected}/>}<span>{zh?'聊天背景预览':'Background preview'}</span></div><div className="wc-background-colors">{presets.map(([color,label])=><button key={label} aria-label={label} aria-pressed={selected===color} onClick={()=>setSelected(color)} style={{backgroundColor:color||'#ededed'}}>{selected===color?'✓':label}</button>)}</div><button className="wc-setting-row" onClick={()=>setAlbum(!album)}>{zh?'从手机相册选择':'Choose from album'}</button>{album&&<div className="wc-background-gallery">{photos.map(photo=><button key={photo.path} aria-label={photo.name} aria-pressed={selected===photo.path} onClick={()=>setSelected(photo.path)}><WechatSmartImage src={photo.path}/>{selected===photo.path&&<span>✓</span>}</button>)}{!photos.length&&<p>{zh?'暂无照片':'No photos'}</p>}</div>}<footer><button onClick={onClose}>{zh?'取消':'Cancel'}</button><button className="wc-primary" data-action="chatInfo.background.save" onClick={()=>{if(selected.startsWith('/sdcard/')&&!isSendableImage(selected))return;s.updateChatSettings(chat.id,{background:selected});onClose();}}>{zh?'完成':'Done'}</button></footer></section>;
}

export function ChatComplaint({chat,onClose}:{chat:ChatSession;onClose:()=>void}){
 const s=useWechatStore(),zh=useLocale()!=='en',draft=s.complaintDrafts?.[chat.id]||{reason:'',details:''};const [done,setDone]=useState(false);
 const reasons=[['发布不适当内容','Inappropriate content'],['欺诈','Fraud'],['骚扰','Harassment'],['其他','Other']];
 if(done)return <section className="wc-chat-settings"><h2>{zh?'投诉已记录':'Complaint recorded'}</h2><p>{zh?"投诉记录已保存。":"Complaint record saved."}</p><button className="wc-primary" onClick={onClose}>{zh?'完成':'Done'}</button></section>;
 return <section className="wc-chat-settings"><h2>{zh?'请选择投诉原因':'Choose a complaint reason'}</h2>{reasons.map(([reason,en])=><button key={reason} className="wc-setting-row" aria-pressed={draft.reason===reason} onClick={()=>s.updateComplaintDraft(chat.id,{reason})}>{zh?reason:en}<span>{draft.reason===reason?'✓':'›'}</span></button>)}<label>{zh?'补充说明（选填）':'Additional details (optional)'}<textarea aria-label={zh?'投诉说明':'Complaint details'} maxLength={500} value={draft.details} onChange={e=>s.updateComplaintDraft(chat.id,{details:e.target.value})}/></label><small>{draft.details.length}/500</small><footer><button onClick={onClose}>{zh?'取消':'Cancel'}</button><button className="wc-primary" data-action="chatInfo.complaint.submit" disabled={!draft.reason} onClick={()=>{if(s.submitChatComplaint(chat.id))setDone(true);}}>{zh?'提交':'Submit'}</button></footer></section>;
}

export function ChatGroupMembers({chat,mode,onClose}:{chat:ChatSession;mode:'invite'|'remove';onClose:()=>void}){
 const s=useWechatStore(),zh=useLocale()!=='en';const [selected,setSelected]=useState<string[]>([]),[confirm,setConfirm]=useState(false);
 const people=s.contacts.filter(c=>!c.isBlacklisted&&(mode==='invite'?!chat.memberIds?.includes(c.wxid):chat.memberIds?.includes(c.wxid)&&c.wxid!==s.user.wxid));
 return <section className="wc-chat-settings"><h2>{mode==='invite'?(zh?'邀请群成员':'Invite members'):(zh?'移出群成员':'Remove members')}</h2>{people.map(person=><button className="wc-setting-row" key={person.wxid} aria-pressed={selected.includes(person.wxid)} onClick={()=>{setConfirm(false);setSelected(selected.includes(person.wxid)?selected.filter(id=>id!==person.wxid):[...selected,person.wxid]);}}><WechatSmartImage src={person.avatar}/>{person.name}<span>{selected.includes(person.wxid)?'✓':'○'}</span></button>)}{!people.length&&<p>{zh?'暂无可选联系人':'No available contacts'}</p>}{confirm&&<p role="alert">{zh?`确认移出选中的 ${selected.length} 位成员？`:`Remove ${selected.length} selected members?`}</p>}<footer><button onClick={onClose}>{zh?'取消':'Cancel'}</button><button className="wc-primary" disabled={!selected.length} data-action={`chatInfo.members.${mode}`} onClick={()=>{if(mode==='remove'&&!confirm){setConfirm(true);return;}if(s.manageGroup(chat.id,mode,selected))onClose();}}>{confirm?(zh?'确认移出':'Confirm removal'):(zh?'完成':'Done')}</button></footer></section>;
}
