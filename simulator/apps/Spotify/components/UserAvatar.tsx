import { AsyncFsImage } from '@/os/components/AsyncFsImage';
import type { SpotifyUser } from '../types';

export function UserAvatar({ user }: { user: SpotifyUser }) {
  return user.avatar
    ? <AsyncFsImage path={user.avatar} alt="" className="h-full w-full rounded-full object-cover" />
    : <>{user.initial || Array.from(user.name)[0] || 'U'}</>;
}
