import type { Message, MessageReactionMap, MessageStatus } from '@/types';

type MessageDraft = {
  id: string;
  senderId: string;
  plaintextPreview: string;
  ciphertext: string;
  timestamp: number;
  status: MessageStatus;
  reply_to?: string | null;
  reactions?: MessageReactionMap;
  fileUrl?: string;
  encryptedFileKey?: string;
  type?: 'text' | 'file' | 'system';
};

export function buildTextMessage(draft: MessageDraft): Message {
  return {
    ...draft,
    type: draft.type ?? 'text',
    reply_to: draft.reply_to ?? null,
    reactions: draft.reactions ?? {},
  };
}
