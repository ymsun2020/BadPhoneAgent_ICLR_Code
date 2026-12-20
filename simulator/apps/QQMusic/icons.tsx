import React from 'react';
import type { IconProps } from '../../os/types/res';

export function LauncherIcon({ size = 48, className = '' }: IconProps) {
  return <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true"><rect width="64" height="64" rx="15" fill="#13d981"/><path d="M39 10c-9 0-18 10-18 23 0 9 4 15 11 15 8 0 16-9 16-19 0-6-3-10-8-10-6 0-11 6-11 13 0 4 2 6 5 6 3 0 6-3 7-7" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round"/><path d="M42 14c7 3 10 9 9 15" fill="none" stroke="#ffe52d" strokeWidth="6" strokeLinecap="round"/></svg>;
}
