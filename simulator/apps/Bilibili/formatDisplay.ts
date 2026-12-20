import { getBilibiliLocale } from './locale';

/** Counts are data; only their presentation changes with the interface language. */
export function formatCount(value: number | string | undefined): string {
  if (value == null) return '0';
  const raw = String(value).trim();
  const match = raw.match(/^([\d.,]+)\s*([万亿kmb]?)(\+?)$/i);
  if (!match) return raw;
  const amount = Number(match[1].replace(/,/g, ''));
  const scale: Record<string, number> = { '万': 1e4, '亿': 1e8, k: 1e3, m: 1e6, b: 1e9 };
  const number = amount * (scale[match[2].toLowerCase()] || 1);
  if (!Number.isFinite(number)) return raw;
  if (getBilibiliLocale() === 'en') return new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(number) + match[3];
  if (/[万亿]/.test(raw)) return raw;
  if (number >= 1e8) return `${(number / 1e8).toFixed(1)}亿${match[3]}`;
  if (number >= 1e4) return `${(number / 1e4).toFixed(1)}万${match[3]}`;
  return String(number) + match[3];
}

/** Translate only the untouched built-in folder name, never custom folder titles. */
export function formatFolderTitle(folder?: { id: string; title: string }): string {
  if (!folder) return getBilibiliLocale() === 'en' ? 'Collection' : '收藏夹';
  return getBilibiliLocale() === 'en' && folder.id === 'fav_default' && folder.title === '默认收藏夹'
    ? 'Default collection' : folder.title;
}

export function formatEpisode(value?: string): string {
  const raw = value || '';
  if (getBilibiliLocale() !== 'en') return raw;
  const updated = raw.match(/^更新至\s*(\d+)\s*[话集]$/);
  if (updated) return `Updated to episode ${updated[1]}`;
  const total = raw.match(/^全\s*(\d+)\s*[话集]$/);
  if (total) return `${total[1]} episodes`;
  const episode = raw.match(/^第\s*(\d+)\s*[话集]$/);
  return episode ? `Episode ${episode[1]}` : raw;
}

export function formatCreator(name?: string): string {
  return name || (getBilibiliLocale() === 'en' ? 'Creator' : 'UP主');
}
