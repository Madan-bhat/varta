export type TabKey = 'chats' | 'search' | 'requests' | 'backup' | 'settings';
export type InviteStatus = 'pending' | 'accepted' | 'declined';
export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read';
export type ChatRole = 'owner' | 'member';
export type MemberStatus = 'accepted' | 'pending';
export type ChatKind = 'direct' | 'group';
export type AuthMode = 'login' | 'create';
export type PillTone = 'primary' | 'neutral' | 'warning';

export type User = {
  id: string;
  username: string;
  displayName: string;
  bio: string;
};

export type Invite = {
  id: string;
  fromUser: string;
  toUser: string;
  status: InviteStatus;
  createdAt: string;
  chatId?: string;
};

export type Message = {
  id: string;
  senderId: string;
  type: 'text' | 'file' | 'system';
  plaintextPreview: string;
  ciphertext: string;
  timestamp: string;
  status: MessageStatus;
  fileUrl?: string;
  encryptedFileKey?: string;
};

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

export type RelayMessage = {
  id: string;
  chatId: string;
  senderId: string;
  ciphertext: string;
  createdAt: string;
  autoDeleteAt: string;
};

export type AppState = {
  currentUserId: string;
  users: User[];
  invites: Invite[];
  chats: Chat[];
  relayQueue: RelayMessage[];
  backups: BackupRecord[];
  deviceName: string;
  relayConnected: boolean;
};
