import { getBackupPath } from './paths';

export function createBackupStorageRecord(userId: string, backupId: string) {
  return getBackupPath(userId, backupId);
}
