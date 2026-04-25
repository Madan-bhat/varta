import type { User } from '@/types';

export function useInviteSearch(users: User[], currentUserId: string, query: string) {
  const normalized = query.trim().toLowerCase();

  return users.filter((user) => {
    if (user.id === currentUserId) {
      return false;
    }

    if (!normalized) {
      return true;
    }

    return (
      user.username.toLowerCase().includes(normalized) ||
      user.displayName.toLowerCase().includes(normalized)
    );
  });
}
