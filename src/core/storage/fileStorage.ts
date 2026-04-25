export function getEncryptedFilePath(userId: string, fileId: string) {
  return `files/${userId}/${fileId}.enc`;
}
