export function getChatKeyRef(chatId: string) {
  return `device-key://${chatId}`;
}

export function getWrappedFileKey(fileId: string) {
  return `wrapped-key://${fileId}`;
}
