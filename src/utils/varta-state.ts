import type { AppState, Chat, User } from '@/types';

export function findUser(state: AppState, userId: string) {
  return state.users.find((user) => user.id === userId);
}

export function findUserById(users: User[], userId: string) {
  return users.find((user) => user.id === userId);
}

export function upsertChat(state: AppState, nextChat: Chat) {
  const existing = state.chats.find((chat) => chat.id === nextChat.id);
  if (!existing) {
    return [nextChat, ...state.chats];
  }

  return state.chats.map((chat) => (chat.id === nextChat.id ? nextChat : chat));
}
