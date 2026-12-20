import { useCallback } from 'react';
import { useLocale } from '@/os/locale';
import { strings } from './res/strings';
import { stringsEn } from './res/strings.en';

// Presentation-only translations. Stored enum values and user content stay unchanged.
const extra: Record<string, string> = {
  "翻译": "Translate",
  "文": "A",
  "人": " people",
  "关注帖子": "Follow post",
  "翻译设置": "Translation settings",
  "减少显示此类帖子": "Show fewer posts like this",
  "为何向我推荐此内容？": "Why am I seeing this post?",
  "复制文本": "Copy text",
  "转发到社区": "Crosspost to a community",
  "大": "OP",
  "编辑": "Edit",
  "娱乐": "Entertainment",
  "头像": "Profile photo",
  "保存": "Save",
  "关注": "Following",
  "评论": "Comments",
  "弹": "DM"
};
const english: Record<string, string> = {
  ...Object.fromEntries(Object.entries(stringsEn).map(([key, value]) => [(strings as Record<string, string>)[key], value])),
  ...extra,
};
export function useUiCopy() {
  const locale = useLocale();
  return useCallback((text: string): string => locale === 'en' ? (english[text] ?? text) : text, [locale]);
}
