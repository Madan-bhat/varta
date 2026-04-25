import type { Chat } from '@/types';

export function persistChatLocally(chat: Chat) {
  return {
    chatId: chat.id,
    path: chat.localPath,
    saved: true,
  };
}
