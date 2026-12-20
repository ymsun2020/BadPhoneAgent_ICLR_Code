import type { ComponentProps } from 'react';
import { ICON_REGISTRY } from '../res/icons';

interface IconRendererProps extends ComponentProps<'svg'> {
  name: keyof typeof ICON_REGISTRY;
  size?: number;
}

export function IconRenderer({ name, size = 22, ...props }: IconRendererProps) {
  const Icon = ICON_REGISTRY[name];
  return <Icon size={size} {...props} />;
}
