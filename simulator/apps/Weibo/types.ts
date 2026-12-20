export interface WeiboUser {
  id: string; nickname: string; bio: string; avatar: string; followers: number; following: number;
}
export interface WeiboPost {
  id: string; authorId: string; body: string; createdAt: number; images: string[];
  video: string | null; poster: string; repostOf: string | null;
  likeCount: number; commentCount: number; repostCount: number;
}
export interface WeiboComment {
  parentCommentId?: string;
  id: string; postId: string; authorId: string; body: string; createdAt: number; images: string[];
}
export interface WeiboMessage { images?: string[];
  id: string; chatId: string; senderId: string; body: string; createdAt: number;
}
export interface WeiboDraft { body: string; images: string[]; alsoRepost?:boolean }
export interface WeiboState {
 commentReplyTargets?: Record<string,string>;
 likedCommentIds?: string[];
 imageDrafts?: Record<string,string[]>;
  people: Record<string,WeiboUser>;
  user: WeiboUser & { postIds: string[]; commentIds: string[]; likedPostIds: string[]; savedPostIds: string[]; followingUserIds: string[] };
  posts: Record<string, WeiboPost>;
  comments: Record<string, WeiboComment>;
  chats: Record<string, { id: string; participantId: string; messageIds: string[] }>;
  messages: Record<string, WeiboMessage>;
  reports: Record<string, { id: string; postId: string; reporterId: string; reason: string; createdAt: number; status: 'submitted' }>;
  drafts: Record<string, WeiboDraft>;
}
export interface WeiboActions {
 setImageDraft: (key:string, images:string[]) => boolean;
  updateDraft: (key: string, patch: Partial<WeiboDraft>) => void;
  publish: (draftKey: string, repostOf?: string) => string | null;
  comment: (postId: string) => string | null;
  setCommentReply: (postId:string,parentId:string)=>void;
  toggleCommentLike: (id:string)=>void;
  sendMessage: (chatId: string) => string | null;
  ensureChat: (userId: string) => string | null;
  toggleLike: (postId: string) => void;
  toggleSave: (postId: string) => void;
  toggleFollow: (userId: string) => void;
  updateProfile: (patch: Partial<Pick<WeiboUser, 'nickname' | 'bio' | 'avatar'>>) => void;
  report: (postId: string, reason: string) => string | null;
}
