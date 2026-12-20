export interface DouyinUser { id: string; nickname: string; avatar: string; bio: string; following: number; followers: number; likes: number }
export interface DouyinVideo { id: string; authorId: string; caption: string; topic: string; media: string; likeCount: number; commentCount: number; duration: string; kind?: 'video' | 'image'; images?: string[]; createdAt?: number }
export interface DouyinComment { id: string; videoId: string; parentCommentId: string | null; authorId: string; body: string; imagePath?: string; createdAt: number }
export interface DouyinLiveMessage { id: string; roomId: string; senderId: string; body: string; createdAt: number }
export interface DouyinMessage { id: string; chatId: string; senderId: string; body: string; createdAt: number; type?: 'text' | 'image' | 'live'; imagePath?: string; original?: boolean; roomId?:string }
export interface DouyinRoom { id: string; title: string; hostId: string; media: string; viewers: number }
export interface DouyinCreateDraft { caption: string; images: string[]; media: string; kind: 'video' | 'image' }
export interface DouyinState {
  liveCoins?: number;
  liveLikes?: Record<string,number>;
  liveGifts?: {id:string;roomId:string;giftId:string;quantity:number;cost:number;createdAt:number}[];
  chatMuted?: Record<string,boolean>;
  videos?: Record<string, DouyinVideo>;
  createDraft?: DouyinCreateDraft;
  user: DouyinUser & { followingUserIds: string[]; followedByUserIds?: string[]; likedVideoIds: string[]; savedVideoIds: string[]; commentIds: string[]; liveMessageIds: string[]; messageIds: string[] };
  comments: Record<string, DouyinComment>;
  liveMessages: Record<string, DouyinLiveMessage>;
  messages: Record<string, DouyinMessage>;
  drafts: Record<string, string>;
  commentImages: Record<string, string>;
}
