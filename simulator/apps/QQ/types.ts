export interface Person { id: string; nickname: string; avatar: string; signature: string; account: string }
export interface Draft { body: string; images: string[]; media?: string; kind?: string; replyToId?: string }
export interface Comment { id: string; postId: string; authorId: string; parentCommentId: string | null; body: string; images: string[]; createdAt: number }
export interface Report { id: string; postId: string; reporterId: string; reason: string; details: string; createdAt: number }
export interface ProfileEdit {id: string; field: 'nickname' | 'signature' | 'avatar'; value: string; createdAt: number}
export interface Post {id: string; authorId: string; body: string; images: string[]; repostOf: string | null; createdAt: number}
export interface Chat {
 id:string; name:string; kind:'direct'|'group'; memberIds:string[];
 ownerId?:string; groupNumber?:string; announcement?:string; myNickname?:string;
 muted?:boolean; pinned?:boolean; allowMemberRename?:boolean;
}
export interface QQState {
 channelReactions?: Record<string, number | null>;
 channelComments?: Record<string, {id:string; authorId:string; body:string; createdAt:number}[]>;
 friendRequests?: Record<string,{id:string;person:Person;note:string;status:'pending'|'accepted'|'rejected'}>;
 groupSchemaVersion?: number;
 imageDrafts?: Record<string,string[]>;
 chats: Record<string,Chat>;
 messages: Record<string,{id:string; chatId:string; senderId:string; body:string; kind?:'system'; imagePath?:string; images?:string[]; file?:{path:string;name:string;size:number;mimeType?:string}; replyToId?:string; createdAt:number}>;
 messageIds: string[];
 user: Person; people: Record<string,Person>; posts: Record<string,Post>; postIds: string[]; feedIds: string[];
 comments: Record<string,Comment>; commentIds: string[]; reports: Record<string,Report>; reportIds: string[];
 profileEdits: Record<string,ProfileEdit>; profileEditIds: string[]; drafts: Record<string,Draft>; likedPostIds: string[];
}
