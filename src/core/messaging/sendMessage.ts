import { buildTextMessage } from './messageModel';

export function createOutgoingTextMessage(args: {
  id: string;
  senderId: string;
  plaintextPreview: string;
  ciphertext: string;
  timestamp: number;
  status: 'sending' | 'sent';
  reply_to?: string | null;
}) {
  return buildTextMessage(args);
}
