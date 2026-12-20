// 图标:从 lucide-react re-export,全部 Ic 前缀;ICON_REGISTRY key 与导出名一致。
// 这是「半可变」文件——每个 App 用到的 lucide 图标集不同,生成默认集后可按需增删。
import {
  Mail, Inbox, Search, Menu, Pencil, ArrowLeft, X, Star, Archive, Trash2,
  MailOpen, MoreVertical, Send, Paperclip, Reply, Forward, Video,
  Layers, Users, Tag, Info, Clock, Bookmark, CalendarClock, Upload, FileText, ShieldAlert,
  ChevronDown,
} from 'lucide-react';

export const IcLauncher = Mail;
export const IcMail = Mail;
export const IcInbox = Inbox;
export const IcSearch = Search;
export const IcMenu = Menu;
export const IcCompose = Pencil;
export const IcBack = ArrowLeft;
export const IcClose = X;
export const IcStar = Star;
export const IcArchive = Archive;
export const IcTrash = Trash2;
export const IcRead = MailOpen;
export const IcMore = MoreVertical;
export const IcSend = Send;
export const IcAttach = Paperclip;
export const IcReply = Reply;
export const IcForward = Forward;
export const IcMeet = Video;
// 抽屉文件夹图标
export const IcAllInboxes = Layers;
export const IcSocial = Users;
export const IcPromotions = Tag;
export const IcUpdates = Info;
export const IcSnoozed = Clock;
export const IcImportant = Bookmark;
export const IcScheduled = CalendarClock;
export const IcOutbox = Upload;
export const IcDrafts = FileText;
export const IcSpam = ShieldAlert;
export const IcChevronDown = ChevronDown;

export const ICON_REGISTRY = {
  IcLauncher, IcMail, IcInbox, IcSearch, IcMenu, IcCompose, IcBack, IcClose,
  IcStar, IcArchive, IcTrash, IcRead, IcMore, IcSend, IcAttach, IcReply, IcForward, IcMeet,
  IcAllInboxes, IcSocial, IcPromotions, IcUpdates, IcSnoozed, IcImportant,
  IcScheduled, IcOutbox, IcDrafts, IcSpam, IcChevronDown,
} as const;
