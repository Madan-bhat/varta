import type { Chat } from '@/types';

export function useChat(chats: Chat[], chatId: string) {
  return chats.find((chat) => chat.id === chatId) ?? chats[0];
}
