import React from 'react';
import { ICON_REGISTRY } from '../res/icons';

/** 数据驱动的图标渲染（icon 名来自 constants/data，必须是 Ic* 前缀） */
export const IconRenderer: React.FC<{ name: string; size?: number; color?: string; className?: string; strokeWidth?: number }> = ({
  name,
  size = 22,
  color,
  className,
  strokeWidth,
}) => {
  const Icon = ICON_REGISTRY[name];
  if (!Icon) return null;
  return <Icon size={size} color={color} className={className} strokeWidth={strokeWidth} />;
};
