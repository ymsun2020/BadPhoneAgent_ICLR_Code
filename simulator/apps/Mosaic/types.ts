export interface MosaicUser {
  id: string;
  name: string;
  handle: string;
  bio: string;
  postIds?: string[];
}

export interface MosaicReply {
  id: string;
  postId: string;
  authorId: string;
  body: string;
  createdLabel: string;
}

export interface MosaicPost {
  id: string;
  authorId: string;
  body: string;
  createdLabel: string;
  replies: MosaicReply[];
  tags: string[];
}

export interface MosaicMessage {
  id: string;
  senderId: string;
  body: string;
  createdLabel: string;
}

export interface MosaicConversation {
  id: string;
  participantId: string;
  messages: MosaicMessage[];
}

export interface MosaicReport {
  id: string;
  postId: string;
  reason: string;
}

export interface MosaicState {
  currentUser: MosaicUser & { postIds: string[] };
  users: Record<string, MosaicUser>;
  posts: Record<string, MosaicPost>;
  conversations: Record<string, MosaicConversation>;
  reports: MosaicReport[];
  openedPostIds: string[];
  settings: { locale: string };
  nextEffectId: string;
}

export interface MosaicActions {
  addPost: (body: string) => void;
  addReply: (postId: string, body: string) => void;
  sendMessage: (conversationId: string, body: string) => void;
  reportPost: (postId: string, reason: string) => void;
  updateProfile: (name: string, bio: string) => void;
  markPostOpened: (postId: string) => void;
}
