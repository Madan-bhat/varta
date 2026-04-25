import { aesEncrypt } from './protocols/aes';

export function encryptMessage(chatId: string, plaintext: string) {
  return aesEncrypt(chatId, plaintext);
}

export function encryptFile(fileId: string) {
  return `encrypted-file://${fileId}`;
}
