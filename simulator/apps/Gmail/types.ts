// App 级类型。「半可变」——数据模型随 App 而变;此为内容/列表型 App(如邮件)的默认。
export interface Contact {
  name: string;
  email: string;
  avatarColor: string;
}

export interface Message {
  id: string;
  sender: string;
  senderInitial: string;
  avatarColor: string;
  subject: string;
  snippet: string;
  body: string;
  time: string;
  unread: boolean;
  starred: boolean;
  important: boolean;
  /** 所在文件夹/分类:Primary | Social | Promotions | Updates | Sent | Drafts | Archived | Trash | Spam */
  category: string;
}
