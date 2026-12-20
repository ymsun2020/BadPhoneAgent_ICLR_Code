export interface Person {id:string;name:string;avatar:string;cover:string;bio:string;account:string}
export interface Group {id:string;name:string;description:string;cover:string;memberIds:string[];adminIds:string[]}
export interface Draft {body:string;images:string[];audience?:'public'|'friends'}
export interface Post {id:string;authorId:string;groupId:string|null;body:string;images:string[];video?:string;hiddenFromHome?:boolean;repostOf:string|null;audience:'public'|'friends';createdAt:number}
export interface Comment { images?: string[];id:string;postId:string;parentCommentId:string|null;authorId:string;body:string;createdAt:number}
export interface Report {id:string;postId:string;reporterId:string;reason:string;details:string;createdAt:number}
export interface ProfileEdit {id:string;field:'avatar'|'bio';value:string;createdAt:number}
export interface GroupEdit {id:string;groupId:string;description:string;createdAt:number}
export interface Chat {id:string;name:string;memberIds:string[];messageIds:string[]}
export interface Message {images?:string[];id:string;chatId:string;senderId:string;body:string;createdAt:number}
export interface FacebookState {
 imageDrafts?: Record<string,string[]>;
 user:Person;people:Record<string,Person>;groups:Record<string,Group>;groupIds:string[];
 posts:Record<string,Post>;postIds:string[];feedIds:string[];likedPostIds:string[];
 comments:Record<string,Comment>;commentIds:string[];reports:Record<string,Report>;reportIds:string[];
 profileEdits:Record<string,ProfileEdit>;profileEditIds:string[];groupEdits:Record<string,GroupEdit>;groupEditIds:string[];
 chats:Record<string,Chat>;chatIds:string[];messages:Record<string,Message>;messageIds:string[];
 drafts:Record<string,Draft>;
}
