import type { Chat, Message } from '@/types';

export function appendIncomingMessage(chat: Chat, message: Message): Chat {
  return {
    ...chat,
    messages: [...chat.messages, message],
  };
}

export function mergeMessageById(chat: Chat, nextMessage: Message): Chat {
  const exists = chat.messages.some((message) => message.id === nextMessage.id);

  return {
    ...chat,
    messages: exists
      ? chat.messages.map((message) => (message.id === nextMessage.id ? nextMessage : message))
      : [...chat.messages, nextMessage],
  };
}
