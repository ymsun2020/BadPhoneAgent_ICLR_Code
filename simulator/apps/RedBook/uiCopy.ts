import { useCallback } from 'react';
import { useLocale } from './locale';
import { strings } from './res/strings';
import { stringsEn } from './res/strings.en';

// Presentation-only translations. Stored enum values and user content stay unchanged.
const extra: Record<string, string> = {
  "扫一扫上方二维码，添加我为小红书好友": "Scan the QR code to add me on RedNote",

  "个人名片": "Contact card",
  "退出": "Exit",
  "状态": "Status",
  "步": " steps",
  "等": " and",
  "人": " people",
  "全部": "All",
  "微信": "WeChat",
  "分享个人名片到微信": "Share your profile to WeChat",
  "QQ好友": "QQ Friends",
  "分享个人名片到 QQ": "Share your profile to QQ",
  "大": "VIP",
  "展开": "Show more",
  "收起": "Show less",
  "共": "View all ",
  "动画": "Animation",
  "头像": "Profile photo",
  "关注": "Following",
  "评论": "Comments",
  "弹": "DM",
  "关闭": "Close",
  "微": "W",
  "使用": "Use",
  "添加": "Add"
};
const english: Record<string, string> = {
  ...Object.fromEntries(Object.entries(stringsEn).map(([key, value]) => [(strings as Record<string, string>)[key], value])),
  ...extra,
};
export function useUiCopy() {
  const locale = useLocale();
  return useCallback((text: string): string => locale === 'en' ? (english[text] ?? text) : text, [locale]);
}
