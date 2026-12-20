import {
  ArrowLeft,
  Check,
  Home,
  Mail,
  MessageCircle,
  MoreHorizontal,
  PenLine,
  Search,
  Send,
  ShieldAlert,
  UserRound,
} from 'lucide-react';
import type { IconProps } from '../../../os/types/res';

export const IcBack = ArrowLeft;
export const IcCheck = Check;
export const IcHome = Home;
export const IcMail = Mail;
export const IcMessage = MessageCircle;
export const IcMore = MoreHorizontal;
export const IcCompose = PenLine;
export const IcSearch = Search;
export const IcSend = Send;
export const IcReport = ShieldAlert;
export const IcProfile = UserRound;

export function IcLauncher({ size = 24, color = 'currentColor', className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" color={color} className={className} aria-hidden="true">
      <rect x="3" y="3" width="8" height="8" rx="1" fill={color} />
      <rect x="13" y="3" width="8" height="8" rx="1" fill={color} opacity="0.45" />
      <rect x="3" y="13" width="8" height="8" rx="1" fill={color} opacity="0.45" />
      <rect x="13" y="13" width="8" height="8" rx="1" fill={color} />
    </svg>
  );
}
