import type { Message } from './message';

export type ChatRole = 'owner' | 'member';
export type MemberStatus = 'accepted' | 'pending';
export type ChatKind = 'direct' | 'group';

export type ChatMember = {
  userId: string;
  role: ChatRole;
  status: MemberStatus;
};

export type Chat = {
  id: string;
  kind: ChatKind;
  title: string;
  localPath: string;
  keyRef: string;
  pendingAcceptance: boolean;
  members: ChatMember[];
  messages: Message[];
  createdAt: string;
};

export type BackupRecord = {
  id: string;
  createdAt: string;
  storagePath: string;
  scope: string;
  protectedBy: string;
};
