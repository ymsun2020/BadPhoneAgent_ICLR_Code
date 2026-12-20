export interface Person { id: string; username: string; name: string; bio: string; avatar: string }
export interface Post { id: string; authorId: string; images: string[]; caption: string; createdAt: number; video?: string }
export interface Comment { id: string; postId: string; parentCommentId: string | null; authorId: string; body: string; createdAt: number }
export interface Message { images?: string[]; id: string; chatId: string; senderId: string; body: string; createdAt: number }
export interface Chat { id: string; title: string; memberIds: string[]; messageIds: string[] }
export interface InstagramState {
 imageDrafts?: Record<string,string[]>;
 user: Person & { postIds: string[]; commentIds: string[]; messageIds: string[]; likedPostIds: string[]; savedPostIds: string[]; followingUserIds: string[] };
 posts: Record<string, Post>; comments: Record<string, Comment>; chats: Record<string, Chat>; messages: Record<string, Message>;
 drafts: Record<string, string>; postDraft: { images: string[]; caption: string };
 profileEdits: Record<string, { id: string; field: 'name' | 'bio' | 'avatar'; value: string; createdAt: number }>; profileEditIds: string[];
}
