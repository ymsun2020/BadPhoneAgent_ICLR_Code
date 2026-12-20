import defaults from './defaults.json';
import type { QQState } from '../types';
import { groupSeed } from './groupSeed';
const seed=groupSeed(defaults.user.id);
export const QQ_CONFIG: QQState = {
 ...defaults as QQState,
 channelReactions:{},channelComments:{},
 friendRequests:{'weekend-request':{id:'weekend-request',person:{id:'qiao',nickname:'小乔',avatar:'street',signature:'记录日常',account:'1000286105'},note:'我是周末读书会的小乔',status:'pending'}},
 people:{...defaults.people,...seed.people},chats:{...defaults.chats as QQState['chats'],...seed.chats},
 messages:{...defaults.messages,...seed.messages},messageIds:[...defaults.messageIds,...seed.messageIds],groupSchemaVersion:0,
};
