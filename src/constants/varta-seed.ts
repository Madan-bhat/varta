import type { AppState } from '@/types';
import { createCiphertext } from '@/utils/crypto';

const now = Date.now();

export const initialState: AppState = {
  currentUserId: 'user-varta',
  deviceName: 'Madan iPhone',
  relayConnected: true,
  users: [
    { id: 'user-varta', username: 'madan', displayName: 'Madan', bio: 'Local device owner' },
    { id: 'user-anaya', username: 'anaya', displayName: 'Anaya Rao', bio: 'Writes with care' },
    { id: 'user-julian', username: 'julian', displayName: 'Julian Vance', bio: 'Design systems' },
    { id: 'user-meera', username: 'meera', displayName: 'Meera Shah', bio: 'Calm product ops' },
    { id: 'user-noah', username: 'noah', displayName: 'Noah Kim', bio: 'Keeps groups tidy' },
    { id: 'user-sana', username: 'sana', displayName: 'Sana Ali', bio: 'Backup ritualist' },
  ],
  invites: [
    {
      id: 'invite-1',
      fromUser: 'user-anaya',
      toUser: 'user-varta',
      status: 'pending',
      createdAt: '2m ago',
    },
    {
      id: 'invite-2',
      fromUser: 'user-varta',
      toUser: 'user-meera',
      status: 'pending',
      createdAt: '14m ago',
    },
    {
      id: 'invite-3',
      fromUser: 'user-julian',
      toUser: 'user-varta',
      status: 'accepted',
      createdAt: 'Yesterday',
      chatId: 'chat-julian',
    },
  ],
  chats: [
    {
      id: 'chat-julian',
      kind: 'direct',
      title: 'Julian Vance',
      localPath: '/local_storage/chats/chat-julian.enc',
      keyRef: 'device-key://chat-julian',
      pendingAcceptance: false,
      createdAt: 'Yesterday',
      members: [
        { userId: 'user-varta', role: 'owner', status: 'accepted' },
        { userId: 'user-julian', role: 'member', status: 'accepted' },
      ],
      messages: [
        {
          id: 'message-1',
          senderId: 'user-julian',
          type: 'text',
          plaintextPreview: 'I reviewed the wireframes. The calmer spacing works.',
          ciphertext: createCiphertext(
            'chat-julian',
            'I reviewed the wireframes. The calmer spacing works.',
          ),
          timestamp: now - 1000 * 60 * 16,
          status: 'read',
          reply_to: null,
          reactions: {
            '👍': ['user-varta'],
          },
        },
        {
          id: 'message-2',
          senderId: 'user-varta',
          type: 'text',
          plaintextPreview: 'Perfect. I am keeping the encryption status subtle in the header.',
          ciphertext: createCiphertext(
            'chat-julian',
            'Perfect. I am keeping the encryption status subtle in the header.',
          ),
          timestamp: now - 1000 * 60 * 12,
          status: 'read',
          reply_to: 'message-1',
          reactions: {
            '❤️': ['user-julian'],
          },
        },
        {
          id: 'message-3',
          senderId: 'user-varta',
          type: 'file',
          plaintextPreview: 'Shared encrypted moodboard.pdf',
          ciphertext: createCiphertext('chat-julian', 'Shared encrypted moodboard.pdf'),
          timestamp: now - 1000 * 60 * 10,
          status: 'delivered',
          reply_to: 'message-2',
          reactions: {},
          fileUrl: 'files/user-varta/file-moodboard.enc',
          encryptedFileKey: 'wrapped-key://file-moodboard',
        },
      ],
    },
    {
      id: 'group-launch',
      kind: 'group',
      title: 'Launch Circle',
      localPath: '/local_storage/chats/group_launch-circle.enc',
      keyRef: 'device-key://group-launch',
      pendingAcceptance: false,
      createdAt: 'Monday',
      members: [
        { userId: 'user-varta', role: 'owner', status: 'accepted' },
        { userId: 'user-julian', role: 'member', status: 'accepted' },
        { userId: 'user-noah', role: 'member', status: 'accepted' },
        { userId: 'user-sana', role: 'member', status: 'pending' },
      ],
      messages: [
        {
          id: 'message-4',
          senderId: 'user-noah',
          type: 'text',
          plaintextPreview: 'Sana is invited, but nothing is visible until she accepts.',
          ciphertext: createCiphertext(
            'group-launch',
            'Sana is invited, but nothing is visible until she accepts.',
          ),
          timestamp: now - 1000 * 60 * 41,
          status: 'delivered',
          reply_to: null,
          reactions: {
            '🔥': ['user-julian', 'user-varta'],
          },
        },
      ],
    },
    {
      id: 'chat-meera',
      kind: 'direct',
      title: 'Meera Shah',
      localPath: '/local_storage/chats/chat-meera.enc',
      keyRef: 'device-key://chat-meera',
      pendingAcceptance: true,
      createdAt: 'Pending',
      members: [
        { userId: 'user-varta', role: 'owner', status: 'accepted' },
        { userId: 'user-meera', role: 'member', status: 'pending' },
      ],
      messages: [],
    },
  ],
  relayQueue: [
    {
      id: 'relay-1',
      chatId: 'chat-julian',
      senderId: 'user-varta',
      ciphertext: createCiphertext('chat-julian', 'Shared encrypted moodboard.pdf'),
      createdAt: '10:14',
      autoDeleteAt: '10:44',
    },
  ],
  backups: [
    {
      id: 'backup-1',
      createdAt: 'Today, 08:15',
      storagePath: 'backups/user-varta/2026-04-19T08-15-00.enc',
      scope: '6 chats + 3 keys',
      protectedBy: 'Password-derived key',
    },
  ],
};
