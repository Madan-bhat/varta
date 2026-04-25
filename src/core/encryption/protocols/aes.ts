export function aesEncrypt(chatId: string, plaintext: string) {
  return `aes256:${chatId}:${Array.from(plaintext)
    .map((char) => char.charCodeAt(0).toString(16).padStart(2, '0'))
    .join('')}`;
}

export function aesDecrypt(ciphertext: string) {
  return ciphertext;
}
