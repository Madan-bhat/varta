# Varta Architecture Notes

## Client-first model

- The device owns chats, keys, and message history.
- Local storage target is `/local_storage/chats/<chat_id>.enc`.
- Every message is appended locally before relay sync.
- Supabase carries metadata, temporary ciphertext packets, and encrypted blobs only.

## Encryption boundary

- Per-chat symmetric key for 1:1 chats after invite acceptance.
- Group chats use a sender-key style shared group key.
- File uploads store encrypted bytes in Storage and a wrapped file key inside the message envelope.
- Backup packages encrypt chat files and keys again with a password-derived key before upload.

## Sync lifecycle

1. User writes a message.
2. Client encrypts locally.
3. Client appends to local vault immediately.
4. Relay packet is posted to Supabase Realtime and the temporary `messages` table.
5. Recipient device decrypts and persists locally.
6. Relay packet is deleted on retention schedule.

## Failure assumptions

- Supabase reset does not destroy chats if the device vault still exists.
- Offline mode only delays sync; it does not block local writes.
- Declined invites never unlock message exchange.
- Backup retries are safe because each upload is encrypted independently.
