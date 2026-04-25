import { persistChatLocally } from '@/core/storage/chatStorage';

export function useLocalChat() {
  return {
    persistChatLocally,
  };
}
