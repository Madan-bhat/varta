export function createCiphertext(chatId: string, text: string) {
  return `aes256:${chatId}:${Array.from(text)
    .map((char) => char.charCodeAt(0).toString(16).padStart(2, '0'))
    .join('')}`;
}
