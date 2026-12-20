import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronLeft, File, FileText, Image, Search, Video, X } from 'lucide-react';
import * as FileSystemService from '@/os/FileSystemService';
import { KeyboardService } from '@/os/keyboard/KeyboardService';
import { useAppStrings } from '@/os/useAppStrings';
import type { FSNode } from '@/os/types';
import { useQQStore } from './state';
import './ChatFiles.css';

const strings = {
  title: '选择文件', cancel: '取消', search: '搜索文件名', clear: '清空搜索',
  files: '文件', images: '图片', videos: '视频', all: '全部', send: '发送',
  loading: '正在读取文件…', empty: '暂无文件', noResults: '没有找到匹配的文件',
  select: '请选择一个文件', selected: '已选择 1 个文件', retry: '重新加载',
  loadFailed: '无法读取文件，请重试', unavailable: '文件已被移动或删除，请重新选择',
  sendFailed: '无法向此聊天发送文件，请返回聊天后重试',
  documents: '文档', downloads: '下载', camera: '相机', pictures: '图片', movies: '视频',
};
const stringsEn: Record<keyof typeof strings, string> = {
  title: 'Select File', cancel: 'Cancel', search: 'Search files', clear: 'Clear search',
  files: 'Files', images: 'Photos', videos: 'Videos', all: 'All', send: 'Send',
  loading: 'Loading files…', empty: 'No files yet', noResults: 'No matching files',
  select: 'Select a file', selected: '1 file selected', retry: 'Reload',
  loadFailed: 'Unable to load files. Please try again.', unavailable: 'This file was moved or deleted. Choose another file.',
  sendFailed: 'Unable to send to this chat. Return to the chat and try again.',
  documents: 'Documents', downloads: 'Downloads', camera: 'Camera', pictures: 'Pictures', movies: 'Videos',
};
type Category = 'files' | 'images' | 'videos' | 'all';
type ErrorKey = 'loadFailed' | 'unavailable' | 'sendFailed';
const categoryOf = (file: FSNode): 'images' | 'videos' | 'files' =>
  file.mimeType?.startsWith('image/') ? 'images' : file.mimeType?.startsWith('video/') ? 'videos' : 'files';
const commonFile = (file: FSNode) => /^\/sdcard\/(Documents|Download|Downloads)\//i.test(file.path) ? 0 : 1;

/** The selection is local; cancel and file sends never overwrite the chat's draft. */
export function ChatFiles({ chatId, onClose }: { chatId: string; onClose: () => void }) {
  const t = useAppStrings(strings, stringsEn);
  const sendFile = useQQStore(s => s.sendFile);
  const [files, setFiles] = useState<FSNode[]>([]);
  const [loading, setLoading] = useState(true);
  const [reload, setReload] = useState(0);
  const [category, setCategory] = useState<Category>('files');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const [error, setError] = useState<ErrorKey | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const sent = useRef(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    FileSystemService.initFileSystem().then(() => {
      if (!active) return;
      // The phone's shared storage index is the sole source; no host picker or host file access.
      setFiles(FileSystemService.searchFiles('', { type: 'file', path: '/sdcard/' }));
    }).catch(() => { if (active) setError('loadFailed'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [reload]);

  const visible = useMemo(() => files.filter(file =>
    (category === 'all' || categoryOf(file) === category) && file.name.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())
  ).sort((a, b) => commonFile(a) - commonFile(b) || b.modifiedAt - a.modifiedAt || a.name.localeCompare(b.name)), [files, category, query]);
  const selectedFile = files.find(file => file.path === selected);
  const close = () => {
    searchRef.current?.blur();
    KeyboardService.hide();
    onClose();
  };
  const confirm = () => {
    if (!selected || sent.current) return;
    if (FileSystemService.getNode(selected)?.type !== 'file') {
      setError('unavailable'); setFiles(previous => previous.filter(file => file.path !== selected)); setSelected(null); return;
    }
    if (!sendFile(chatId, selected)) { setError('sendFailed'); return; }
    sent.current = true;
    close();
  };
  const folderName = (file: FSNode) => {
    const folder = file.path.split('/').at(-2) || '';
    const names: Record<string, string> = { Documents: t.documents, Download: t.downloads, Downloads: t.downloads, Camera: t.camera, Pictures: t.pictures, Movies: t.movies };
    return names[folder] || folder;
  };

  return <section className="qq-chat-files" role="dialog" aria-modal="true" aria-label={t.title} data-status-bar-foreground="dark" data-navigation-bar-foreground="dark">
    <header className="qq-chat-files-header">
      <button type="button" data-keep-keyboard aria-label={t.cancel} onClick={close}><ChevronLeft size={26}/></button>
      <strong>{t.title}</strong><span/>
    </header>
    <div className="qq-chat-files-search">
      <Search size={18} aria-hidden="true"/>
      <input ref={searchRef} type="search" placeholder={t.search} aria-label={t.search} value={query} onChange={event => setQuery(event.target.value)}/>
      {query && <button type="button" data-keep-keyboard aria-label={t.clear} onClick={() => { setQuery(''); searchRef.current?.focus(); }}><X size={18}/></button>}
    </div>
    <nav className="qq-chat-files-tabs" aria-label={t.title}>
      {(['files', 'images', 'videos', 'all'] as const).map(value => <button type="button" key={value} aria-pressed={category === value} onClick={() => setCategory(value)}>{t[value]}</button>)}
    </nav>
    <main className="qq-chat-files-list" data-scroll-container="qq-files" data-scroll-direction="vertical">
      {loading ? <p className="qq-chat-files-empty">{t.loading}</p> : visible.length ? visible.map(file => {
        const kind = categoryOf(file), Icon = kind === 'images' ? Image : kind === 'videos' ? Video : /pdf|document|text|sheet|presentation/.test(file.mimeType || '') ? FileText : File;
        return <button type="button" className="qq-chat-files-row" key={file.path} aria-label={file.name} aria-pressed={selected === file.path} data-file-path={file.path} onClick={() => { setSelected(previous => previous === file.path ? null : file.path); setError(null); }}>
          <span className={`qq-chat-files-icon ${kind}`}><Icon size={27}/></span>
          <span className="qq-chat-files-info"><strong>{file.name}</strong><small>{FileSystemService.formatFileSize(file.size)} · {folderName(file)}</small></span>
          <span className="qq-chat-files-check" aria-hidden="true">{selected === file.path && <Check size={16}/>}</span>
        </button>;
      }) : <p className="qq-chat-files-empty">{query ? t.noResults : t.empty}</p>}
    </main>
    {error && <div className="qq-chat-files-error" role="alert">{t[error]}{error === 'loadFailed' && <button type="button" onClick={() => setReload(value => value + 1)}>{t.retry}</button>}</div>}
    <footer className="qq-chat-files-footer">
      <span><strong>{selectedFile ? t.selected : t.select}</strong>{selectedFile && <small>{selectedFile.name}</small>}</span>
      <button type="button" data-keep-keyboard disabled={!selected || loading} onClick={confirm}>{t.send}{selected ? ' (1)' : ''}</button>
    </footer>
  </section>;
}
