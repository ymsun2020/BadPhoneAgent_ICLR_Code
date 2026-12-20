export interface Channel { id: string; name: string; handle: string; avatar: string; banner: string; description: string; subscribers: number }
export interface Video { id: string; channelId: string; title: string; media: string; kind: string; viewCount: number; likeCount: number; publishedAt: number; duration: number; description?: string; visibility?: 'public'|'unlisted'|'private'; madeForKids?: boolean }
export interface Comment { images?: string[]; id: string; videoId: string; authorId: string; parentCommentId: string | null; body: string; createdAt: number }
export interface Report { id: string; videoId: string; reporterId: string; reason: string; details: string; createdAt: number }
export interface CommunityPost {id:string;channelId:string;body:string;images:string[];createdAt:number}
export interface UploadDraft {path:string;title:string;description:string;visibility:'public'|'unlisted'|'private';madeForKids:boolean}
export interface YouTubeState {
 communityPosts?: Record<string,CommunityPost>;
 uploadDraft?: UploadDraft;
 imageDrafts?: Record<string,string[]>;
 videos: Record<string,Video>; channels: Record<string,Channel>;
 user: Channel & { likedVideoIds: string[]; dislikedVideoIds: string[]; savedVideoIds: string[]; subscribedChannelIds: string[]; commentIds: string[]; reportIds: string[] };
 comments: Record<string, Comment>;
 reports: Record<string, Report>;
 profileEdits: Record<string, {id: string; field: 'description' | 'avatar' | 'name'; value: string; createdAt: number}>;
 profileEditIds: string[];
 drafts: Record<string,string>;
 historyVideoIds: string[];
 searchHistory: string[];
}
