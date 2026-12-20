import { useUiCopy } from '@/apps/Bilibili/uiCopy';
import React from 'react';
import { useLocale as useSystemLocale } from '@/os/locale';
import { SettingLayout, SettingSection, SettingRadioGroup } from './index';
import { useBilibiliStore } from '../../state';

const OPTIONS = [
  { id: 'zh', label: '简体中文' },
  { id: 'zh-TW', label: '繁體中文' },
  { id: 'en', label: 'English' },
  { id: 'ja', label: '日本語' },
];

export const SettingsLanguagePage: React.FC = () => {
  const ui = useUiCopy();
  const settings = useBilibiliStore(s => s.settings);
  const osLocale = useSystemLocale();
  const value = settings.languageSystemLocale === osLocale ? (settings.language || 'system') : 'system';
  const setSetting = useBilibiliStore((s) => s.setSetting);

  return (
    <SettingLayout title={ui("语言")}>
      <SettingSection title={ui("App 语言")} />
      <SettingRadioGroup
        options={[{ id: 'system', label: ui('跟随系统') }, ...OPTIONS]}
        value={value}
        onChange={(id) => setSetting('language', id)}
      />
      <div className="h-8" />
    </SettingLayout>
  );
};
