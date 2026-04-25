import type { Chat } from '@/types';

export function useMessages(chat?: Chat) {
  return chat?.messages ?? [];
}
