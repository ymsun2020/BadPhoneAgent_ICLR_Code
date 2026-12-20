import { useUiCopy } from '@/apps/Bilibili/uiCopy';
import React from 'react';
import { SettingLayout, SettingItemSwitch, SettingItemArrow } from './index';
import { useBilibiliStore } from '../../state';

export const SettingsOfflinePage: React.FC = () => {
  const ui = useUiCopy();
  const setSetting = useBilibiliStore((s) => s.setSetting);
  const autoDownload = useBilibiliStore((s) => s.settings.offline.autoDownload) ?? true;

  return (
    <SettingLayout title={ui("离线设置")}>
      <SettingItemSwitch
        label={ui("自动下载")}
        subtitle={ui("自动开始未完成的下载任务")}
        checked={autoDownload}
        onChange={(v) => setSetting('offline.autoDownload', v)}
      />
      <SettingItemArrow label={ui("离线诊断")} />
      <SettingItemArrow label={ui("外置存储卡测试")} />
      <div className="h-8" />
    </SettingLayout>
  );
};
