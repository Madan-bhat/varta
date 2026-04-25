export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read';
export type MessageReactionMap = Record<string, string[]>;

export type Message = {
  id: string;
  senderId: string;
  type: 'text' | 'file' | 'system';
  plaintextPreview: string;
  ciphertext: string;
  timestamp: number;
  status: MessageStatus;
  reply_to: string | null;
  reactions: MessageReactionMap;
  fileUrl?: string;
  encryptedFileKey?: string;
};

export type RelayMessage = {
  id: string;
  chatId: string;
  senderId: string;
  ciphertext: string;
  createdAt: string;
  autoDeleteAt: string;
};
