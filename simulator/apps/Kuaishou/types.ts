export interface Person { id: string; nickname: string; avatar: string; bio: string; account: string }
export interface Draft { body: string; images: string[]; media?: string; kind?: string }
export interface Comment { id: string; postId: string; authorId: string; parentCommentId: string | null; body: string; images: string[]; createdAt: number }
export interface Report { id: string; postId: string; reporterId: string; reason: string; details: string; createdAt: number }
export interface ProfileEdit {id: string; field: 'nickname' | 'bio' | 'avatar'; value: string; createdAt: number}
export interface Post {id: string; authorId: string; body: string; kind: string; media: string; images: string[]; createdAt: number; likeCount: number; commentCount: number}
export interface Message {id: string; chatId: string; senderId: string; body: string; images: string[]; createdAt: number}
export interface Chat {id: string; userId: string; mutual: boolean; messageIds: string[]}
export interface KuaishouState {
 commentReactions?: Record<string,'like'|'dislike'>;
 user: Person; people: Record<string,Person>; posts: Record<string,Post>; postIds: string[]; feedIds: string[];
 comments: Record<string,Comment>; commentIds: string[]; reports: Record<string,Report>; reportIds: string[];
 profileEdits: Record<string,ProfileEdit>; profileEditIds: string[]; drafts: Record<string,Draft>; likedPostIds: string[]; chats: Record<string,Chat>; messages: Record<string,Message>; messageIds: string[]; savedPostIds: string[]; followingIds: string[];
}
