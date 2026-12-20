import { useUiCopy } from '@/apps/Bilibili/uiCopy';
import React from 'react';
import { SettingLayout, SettingSection, SettingItemArrow, SettingItemSwitch } from './index';
import { useBilibiliStore } from '../../state';

export const SettingsPushPage: React.FC = () => {
  const ui = useUiCopy();
  const setSetting = useBilibiliStore((s) => s.setSetting);
  const settings = useBilibiliStore((s) => s.settings);
  const toggle = (key: string) => settings.push[key] ?? true;
  const set = (key: string, v: boolean) => setSetting(`push.${key}`, v);

  return (
    <SettingLayout title={ui("推送设置")}>
      <SettingItemArrow label={ui("接收消息通知总开关 [已开启]")} subtitle={ui("请在您设备的「设置-通知」中,选择「哔哩哔哩」进行修改")} />
      <SettingItemArrow label={ui("消息免打扰")} subtitle={ui("开启后,免打扰时间内将不会收到推送消息")} />
      <SettingSection title={ui("互动通知")} />
      <SettingItemSwitch label={ui("点赞")} checked={toggle('like')} onChange={(v) => set('like', v)} />
      <SettingItemSwitch label={ui("评论")} checked={toggle('comment')} onChange={(v) => set('comment', v)} />
      <SettingItemSwitch label="@" checked={toggle('at')} onChange={(v) => set('at', v)} />
      <SettingSection title={ui("私信通知")} />
      <SettingItemSwitch label={ui("聊天消息")} checked={toggle('chat')} onChange={(v) => set('chat', v)} />
      <SettingSection title={ui("关注通知")} />
      <SettingItemSwitch label={ui("关注up主的更新提醒")} checked={toggle('followUp')} onChange={(v) => set('followUp', v)} />
      <SettingSection title={ui("内容推荐")} />
      <SettingItemSwitch label={ui("推荐可能感兴趣的内容")} checked={toggle('recommend')} onChange={(v) => set('recommend', v)} />
      <SettingItemSwitch label={ui("热点")} checked={toggle('hot')} onChange={(v) => set('hot', v)} />
      <SettingItemSwitch label={ui("活动")} checked={toggle('activity')} onChange={(v) => set('activity', v)} />
      <SettingSection title={ui("订阅/预约通知")} />
      <SettingItemSwitch label={ui("追番追剧更新提醒")} checked={toggle('chase')} onChange={(v) => set('chase', v)} />
      <SettingItemSwitch label={ui("直播提醒")} checked={toggle('live')} onChange={(v) => set('live', v)} />
      <SettingItemSwitch label={ui("订阅合集更新提醒")} checked={toggle('collection')} onChange={(v) => set('collection', v)} />
      <SettingItemSwitch label={ui("搜索内容更新提醒")} checked={toggle('search')} onChange={(v) => set('search', v)} />
      <SettingItemSwitch label={ui("其他订阅/预约提醒")} checked={toggle('otherSub')} onChange={(v) => set('otherSub', v)} />
      <SettingSection title={ui("UP主小助手")} />
      <SettingItemSwitch label={ui("投稿服务通知")} checked={toggle('upload')} onChange={(v) => set('upload', v)} />
      <SettingSection title={ui("服务通知")} />
      <SettingItemSwitch label={ui("物流与订单通知")} checked={toggle('logistics')} onChange={(v) => set('logistics', v)} />
      <SettingItemSwitch label={ui("增值服务通知")} checked={toggle('value')} onChange={(v) => set('value', v)} />
      <SettingSection title={ui("其他通知")} />
      <SettingItemSwitch label={ui("账号安全通知")} checked={toggle('security')} onChange={(v) => set('security', v)} />
      <SettingItemSwitch label={ui("其他通知")} checked={toggle('other')} onChange={(v) => set('other', v)} />
      <SettingSection title={ui("APP内通知横幅")} />
      <SettingItemSwitch label={ui("应用内顶部横幅提醒")} subtitle={ui("开启后，应用使用期间会收到推送通知")} checked={toggle('banner')} onChange={(v) => set('banner', v)} />
      <div className="h-8" />
    </SettingLayout>
  );
};
