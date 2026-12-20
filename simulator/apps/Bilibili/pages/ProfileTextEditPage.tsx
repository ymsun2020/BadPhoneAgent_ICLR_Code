import React, { useContext, useRef, useState } from 'react';
import { UNSAFE_NavigationContext, useNavigate } from 'react-router-dom';
import { IcNavBack } from '../res/icons';
import { useBilibiliStore } from '../state';
import { useLocale } from '../locale';
import { KeyboardService } from '@/os/keyboard/KeyboardService';
import { memoryHistoryPopToFirstMatch } from '@/os/utils/memoryHistoryPopTo';

export function ProfileTextEditPage({ field }: { field: 'name' | 'sign' }) {
  const user = useBilibiliStore(state => state.user);
  const [value, setValue] = useState(user[field] || '');
  const inputRef = useRef<HTMLInputElement>(null);
  const en = useLocale() === 'en';
  const navigate = useNavigate();
  const { navigator } = useContext(UNSAFE_NavigationContext);
  const isName = field === 'name';
  const title = isName ? (en ? 'Edit nickname' : '修改昵称') : (en ? 'Edit signature' : '修改个性签名');
  const placeholder = isName ? (en ? 'Enter a nickname' : '请输入新昵称') : (en ? 'Enter a signature' : '请输入新个性签名');

  const leave = () => {
    (document.activeElement as HTMLElement | null)?.blur();
    KeyboardService.hide();
    // Directly opened editors may have no profile page in their history.
    if (!memoryHistoryPopToFirstMatch(navigator, ['/profile/edit'])) navigate('/profile/edit', { replace: true });
  };
  const save = (event: React.FormEvent) => {
    event.preventDefault();
    if (isName && !value.trim()) return;
    useBilibiliStore.getState().updateUser(isName ? { name: value.trim() } : { sign: value.trim() });
    leave();
  };

  return <form className="flex flex-col h-full bg-app-bg" onSubmit={save}>
    <header className="flex items-center justify-between px-3 pt-10 pb-2 bg-app-surface shrink-0" data-keep-keyboard="true">
      <button type="button" aria-label={en ? 'Cancel' : '取消'} style={{ minWidth: 44, minHeight: 44 }} onClick={leave}>
        <IcNavBack size={24} className="text-app-text"/>
      </button>
      <h1 className="text-[16px] font-medium text-app-text">{title}</h1>
      <button type="submit" data-action={`bilibili.profile.${field}.save`} disabled={isName && !value.trim()}
        style={{ minWidth: 56, minHeight: 44 }} className="text-[14px] font-medium text-app-primary disabled:text-gray-400">
        {en ? 'Save' : '保存'}
      </button>
    </header>
    <main className="p-4 flex-1 min-h-0 overflow-y-auto">
      <div className="relative">
        {isName ? <input data-caret-on-focus="end" ref={inputRef} type="text" value={value} autoFocus aria-label={title} enterKeyHint="done"
          data-action="bilibili.profile.name.input" data-action-type="input" placeholder={placeholder}
          onChange={event => setValue(event.target.value)}
          className="w-full bg-transparent border-b-2 border-app-primary py-3 pr-12 text-[15px] focus:outline-none placeholder-gray-400"/>
          : <textarea data-caret-on-focus="end" value={value} autoFocus aria-label={title} maxLength={70} placeholder={placeholder}
            data-action="bilibili.profile.sign.input" data-action-type="input" onChange={event => setValue(event.target.value)}
            className="w-full h-40 bg-transparent border-b-2 border-app-primary text-[15px] focus:outline-none resize-none placeholder-gray-400"/>}
        {isName && value && <button type="button" aria-label={en ? 'Clear nickname' : '清空昵称'} data-keep-keyboard="true"
          onClick={() => { setValue(''); inputRef.current?.focus(); }} style={{ minWidth: 44, minHeight: 44 }} className="absolute right-0 top-0 text-gray-400">×</button>}
      </div>
      <p className="mt-3 text-[12px] text-gray-400" role="status">
        {isName ? (!value.trim() ? (en ? 'Nickname cannot be empty' : '昵称不能为空') : (en ? 'Your nickname appears on your profile.' : '昵称将显示在个人资料中。')) : `${value.length}/70`}
      </p>
    </main>
  </form>;
}
