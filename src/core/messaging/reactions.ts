import type { Message, MessageReactionMap } from '@/types';

export function toggleReactionOnMessage(
  message: Message,
  emoji: string,
  userId: string,
): { message: Message; action: 'add' | 'remove' } {
  const nextReactions: MessageReactionMap = { ...message.reactions };
  const currentUsers = new Set(nextReactions[emoji] ?? []);
  let action: 'add' | 'remove' = 'add';

  if (currentUsers.has(userId)) {
    currentUsers.delete(userId);
    action = 'remove';
  } else {
    currentUsers.add(userId);
  }

  const nextUsers = Array.from(currentUsers);
  if (nextUsers.length) {
    nextReactions[emoji] = nextUsers;
  } else {
    delete nextReactions[emoji];
  }

  return {
    action,
    message: {
      ...message,
      reactions: nextReactions,
    },
  };
}
