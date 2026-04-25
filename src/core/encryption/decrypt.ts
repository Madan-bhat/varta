import { aesDecrypt } from './protocols/aes';

export function decryptMessage(ciphertext: string) {
  return aesDecrypt(ciphertext);
}
