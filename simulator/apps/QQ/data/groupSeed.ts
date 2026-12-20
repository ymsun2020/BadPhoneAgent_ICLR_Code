import { now } from '@/os/TimeService';
import type { QQState } from '../types';

/** Neutral fixtures reproduce the five-member group visible in tasks 0165–0262. */
export function groupSeed(userId:string) {
 const people:QQState['people']={
  mori:{id:'mori',nickname:'小森',avatar:'desk',signature:'一起分享日常',account:'1000286103'},
  ming:{id:'ming',nickname:'明远',avatar:'basketball',signature:'周末一起运动',account:'1000286104'},
 };
 const chats:QQState['chats']={
  'weekend-friends':{id:'weekend-friends',kind:'group',name:'林舟、夏小雨、小森的群聊',memberIds:[userId,'lin','reader','mori','ming'],ownerId:'lin',groupNumber:'628106845',announcement:'欢迎加入，大家可以在这里分享生活和周末安排。',allowMemberRename:true},
  mori:{id:'mori',name:'小森',kind:'direct',memberIds:[userId,'mori']},
  ming:{id:'ming',name:'明远',kind:'direct',memberIds:[userId,'ming']},
 };
 const time=now();
 const messages:QQState['messages']={
  'qq-seed-lin':{id:'qq-seed-lin',chatId:'lin',senderId:'lin',body:'周末有空一起散步吗？',createdAt:time-60000},
  'qq-seed-group-invite':{id:'qq-seed-group-invite',chatId:'weekend-friends',senderId:'lin',kind:'system',body:'林舟的日常邀请你加入了群聊',createdAt:time-120000},
  'qq-seed-reader':{id:'qq-seed-reader',chatId:'reader',senderId:'reader',body:'我们已成功添加为好友，现在可以开始聊天啦～',createdAt:time-180000},
  'qq-seed-mori':{id:'qq-seed-mori',chatId:'mori',senderId:'mori',body:'很高兴认识你',createdAt:time-240000},
  'qq-seed-ming':{id:'qq-seed-ming',chatId:'ming',senderId:'ming',body:'我们已成功添加为好友，现在可以开始聊天啦～',createdAt:time-300000},
 };
 return {people,chats,messages,messageIds:Object.keys(messages)};
}
