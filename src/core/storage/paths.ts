export function getChatFilePath(chatId: string) {
  return `/local_storage/chats/${chatId}.enc`;
}

export function getGroupChatFilePath(chatId: string) {
  return `/local_storage/chats/${chatId}.enc`;
}

export function getBackupPath(userId: string, backupId: string) {
  return `backups/${userId}/${backupId}.enc`;
}
