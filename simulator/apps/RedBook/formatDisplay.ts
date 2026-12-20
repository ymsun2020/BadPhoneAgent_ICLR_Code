import { getRedBookLocale } from './locale';

/** Localize numerical metadata without changing search terms or stored data. */
export function formatHeat(value: string | number): string {
  const raw = String(value);
  if (getRedBookLocale() !== 'en') return raw;
  const match = raw.trim().match(/^([\d.,]+)\s*([万亿]?)$/);
  if (!match) return raw;
  const n = Number(match[1].replace(/,/g, '')) * (match[2] === '万' ? 1e4 : match[2] === '亿' ? 1e8 : 1);
  return Number.isFinite(n) ? new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(n) : raw;
}
