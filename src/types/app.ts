import type { BackupRecord, Chat } from './chat';
import type { Invite } from './invite';
import type { RelayMessage } from './message';
import type { User } from './user';

export type TabKey = 'chats' | 'search' | 'requests' | 'backup' | 'settings';
export type AuthMode = 'login' | 'create';
export type PillTone = 'primary' | 'neutral' | 'warning';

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
