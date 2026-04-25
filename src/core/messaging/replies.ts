import type { Message } from '@/types';

export function getReplyTargetPreview(
  messages: Message[],
  replyToId: string | null,
): Message | null {
  if (!replyToId) {
    return null;
  }

  return messages.find((message) => message.id === replyToId) ?? null;
}
