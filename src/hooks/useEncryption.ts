import { decryptMessage, encryptMessage } from '@/core/encryption';

export function useEncryption() {
  return {
    decryptMessage,
    encryptMessage,
  };
}
