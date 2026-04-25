import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Appbar, MD3LightTheme, PaperProvider, Text } from 'react-native-paper';

import { styles } from '@/components/ui/styles';
import { initialState } from '@/constants/varta-seed';
import { encryptMessage, getChatKeyRef } from '@/core/encryption';
import { buildTextMessage } from '@/core/messaging/messageModel';
import { toggleReactionOnMessage } from '@/core/messaging/reactions';
import { createOutgoingTextMessage } from '@/core/messaging/sendMessage';
import { createBackupStorageRecord, getChatFilePath } from '@/core/storage';
import { createRelayPacket, enqueueRelayMessage, mergeMessageById } from '@/core/sync';
import { AuthScreen } from '@/modules/auth/screens/AuthScreen';
import { BackupView } from '@/modules/backup/screens/BackupScreen';
import { ChatScreen } from '@/modules/chats/screens/ChatScreen';
import { toggleSelectedMember } from '@/modules/groups/hooks/useSelectedMembers';
import { SearchView } from '@/modules/groups/screens/SearchScreen';
import { useInviteSearch } from '@/modules/invites/hooks/useInviteSearch';
import { RequestsView } from '@/modules/invites/screens/RequestsScreen';
import { SettingsView } from '@/modules/settings/screens/SettingsScreen';
import { useAuthStore } from '@/store/useAuthStore';
import { useChatStore } from '@/store/useChatStore';
import type { AppState, Chat, Message } from '@/types';
import { findUser, upsertChat } from '@/utils/varta-state';

const Tab = createBottomTabNavigator();

const paperTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#4f6fe7',
    secondary: '#697284',
    background: '#f7f9fb',
    surface: '#ffffff',
    surfaceVariant: '#f0f4f7',
    onSurface: '#2c3437',
    onSurfaceVariant: '#808894',
    outline: '#e5e9ef',
  },
};

function Shell({
  variant,
  children,
}: {
  variant: 'chats' | 'chat' | 'requests' | 'search' | 'settings' | 'backup';
  children: React.ReactNode;
}) {
  return (
    <View style={styles.appShell}>
      {variant === 'chats' ? (
        <Appbar.Header style={{ backgroundColor: '#f7f9fb' }}>
          <Appbar.Action icon={() => <View style={styles.topAvatarBadge}><Text style={styles.topAvatarBadgeText}>V</Text></View>} onPress={() => null} />
          <Appbar.Content title="Veritas" titleStyle={{ textAlign: 'center', fontWeight: '700' }} />
          <Appbar.Action icon="square-edit-outline" color="#4f6fe7" onPress={() => null} />
        </Appbar.Header>
      ) : null}

      {variant === 'requests' ? (
        <Appbar.Header style={{ backgroundColor: '#f7f9fb' }}>
          <Appbar.Action icon="menu" color="#4f6fe7" onPress={() => null} />
          <Appbar.Content title="REQUESTS" titleStyle={{ textAlign: 'center', fontWeight: '700', color: '#4f6fe7', fontSize: 18 }} />
          <Appbar.Action icon="dots-vertical" color="#4f6fe7" onPress={() => null} />
        </Appbar.Header>
      ) : null}

      {variant === 'search' ? (
        <Appbar.Header style={{ backgroundColor: '#f7f9fb' }}>
          <Appbar.Action icon={() => <View style={styles.topAvatarBadge}><Text style={styles.topAvatarBadgeText}>M</Text></View>} onPress={() => null} />
          <Appbar.Content title="The Messenger" titleStyle={{ fontWeight: '700' }} />
          <Appbar.Action icon="dots-vertical" onPress={() => null} />
        </Appbar.Header>
      ) : null}

      {variant === 'chat' ? (
        <Appbar.Header style={{ backgroundColor: '#f7f9fb' }}>
          <Appbar.Action icon="arrow-left" onPress={() => null} />
          <Appbar.Action icon={() => <View style={styles.chatHeaderAvatar}><Text style={styles.chatHeaderAvatarText}>J</Text></View>} onPress={() => null} />
          <Appbar.Content title="Julian Vance" titleStyle={{ fontWeight: '700' }} />
          <Appbar.Action icon="dots-vertical" onPress={() => null} />
        </Appbar.Header>
      ) : null}

      {(variant === 'settings' || variant === 'backup') ? (
        <Appbar.Header style={{ backgroundColor: '#f7f9fb' }}>
          <Appbar.Content title={variant === 'settings' ? 'Settings' : 'Backup'} titleStyle={{ fontWeight: '700' }} />
        </Appbar.Header>
      ) : null}

      <ScrollView contentContainerStyle={styles.content}>{children}</ScrollView>
    </View>
  );
}

export default function App() {
  const [state, setState] = useState<AppState>(initialState);
  const {
    authMode,
    password,
    setAuthMode,
    setPassword,
    setSignedIn,
    setUsername,
    signedIn,
    username,
  } = useAuthStore();
  const {
    backupPassword,
    composer,
    searchQuery,
    selectedChatId,
    selectedForGroup,
    setBackupPassword,
    setComposer,
    setSearchQuery,
    setSelectedChatId,
    setSelectedForGroup,
  } = useChatStore();
  const [replyTargetId, setReplyTargetId] = useState<string | null>(null);

  const selectedChat = state.chats.find((chat) => chat.id === selectedChatId) ?? state.chats[0];
  const incomingInvites = state.invites.filter(
    (invite) => invite.toUser === state.currentUserId && invite.status === 'pending',
  );
  const searchableUsers = useInviteSearch(state.users, state.currentUserId, searchQuery);
  const replyTarget = selectedChat?.messages.find((message) => message.id === replyTargetId) ?? null;

  const acceptInvite = (inviteId: string) => {
    setState((previous) => {
      const invite = previous.invites.find((item) => item.id === inviteId);
      if (!invite) {
        return previous;
      }

      const sender = findUser(previous, invite.fromUser);
      const chatId = invite.chatId ?? `chat-${invite.fromUser}`;
      const nextChat: Chat = {
        id: chatId,
        kind: 'direct',
        title: sender?.displayName ?? 'Secure contact',
        localPath: getChatFilePath(chatId),
        keyRef: getChatKeyRef(chatId),
        pendingAcceptance: false,
        createdAt: 'Just now',
        members: [
          { userId: previous.currentUserId, role: 'owner', status: 'accepted' },
          { userId: invite.fromUser, role: 'member', status: 'accepted' },
        ],
        messages: [
          buildTextMessage({
            id: `system-${invite.id}`,
            senderId: invite.fromUser,
            plaintextPreview: 'Conversation started.',
            ciphertext: encryptMessage(chatId, 'Conversation started.'),
            timestamp: Date.now(),
            status: 'read',
            reply_to: null,
            reactions: {},
          }),
        ],
      };

      return {
        ...previous,
        invites: previous.invites.map((item) =>
          item.id === inviteId ? { ...item, status: 'accepted', chatId } : item,
        ),
        chats: upsertChat(previous, nextChat),
      };
    });

    const invite = state.invites.find((item) => item.id === inviteId);
    if (invite) {
      setSelectedChatId(invite.chatId ?? `chat-${invite.fromUser}`);
    }
  };

  const declineInvite = (inviteId: string) => {
    setState((previous) => ({
      ...previous,
      invites: previous.invites.map((invite) =>
        invite.id === inviteId ? { ...invite, status: 'declined' } : invite,
      ),
    }));
  };

  const sendInvite = (targetId: string) => {
    const existingPending = state.invites.find(
      (invite) =>
        invite.toUser === targetId &&
        invite.fromUser === state.currentUserId &&
        invite.status === 'pending',
    );

    if (existingPending) {
      return;
    }

    setState((previous) => ({
      ...previous,
      invites: [
        {
          id: `invite-${Date.now()}`,
          fromUser: previous.currentUserId,
          toUser: targetId,
          status: 'pending',
          createdAt: 'Just now',
          chatId: `chat-${targetId}`,
        },
        ...previous.invites,
      ],
      chats: upsertChat(previous, {
        id: `chat-${targetId}`,
        kind: 'direct',
        title: findUser(previous, targetId)?.displayName ?? 'Pending chat',
        localPath: getChatFilePath(`chat-${targetId}`),
        keyRef: getChatKeyRef(`chat-${targetId}`),
        pendingAcceptance: true,
        createdAt: 'Pending',
        members: [
          { userId: previous.currentUserId, role: 'owner', status: 'accepted' },
          { userId: targetId, role: 'member', status: 'pending' },
        ],
        messages: [],
      }),
    }));
  };

  const createGroupInvite = () => {
    if (selectedForGroup.length < 2) {
      return;
    }

    const groupId = `group-${Date.now()}`;
    const titles = selectedForGroup
      .map((userId) => findUser(state, userId)?.displayName.split(' ')[0] ?? 'Member')
      .join(', ');

    setState((previous) => ({
      ...previous,
      chats: [
        {
          id: groupId,
          kind: 'group',
          title: `Circle: ${titles}`,
          localPath: getChatFilePath(groupId),
          keyRef: getChatKeyRef(groupId),
          pendingAcceptance: false,
          createdAt: 'Just now',
          members: [
            { userId: previous.currentUserId, role: 'owner', status: 'accepted' },
            ...selectedForGroup.map((userId) => ({
              userId,
              role: 'member' as const,
              status: 'pending' as const,
            })),
          ],
          messages: [
            buildTextMessage({
              id: `message-${groupId}`,
              senderId: previous.currentUserId,
              plaintextPreview: 'Group created.',
              ciphertext: encryptMessage(groupId, 'Group created.'),
              timestamp: Date.now(),
              status: 'sent',
              reply_to: null,
              reactions: {},
            }),
          ],
        },
        ...previous.chats,
      ],
      invites: [
        ...selectedForGroup.map((userId) => ({
          id: `invite-${groupId}-${userId}`,
          fromUser: previous.currentUserId,
          toUser: userId,
          status: 'pending' as const,
          createdAt: 'Just now',
          chatId: groupId,
        })),
        ...previous.invites,
      ],
    }));

    setSelectedForGroup([]);
    setSelectedChatId(groupId);
  };

  const sendMessage = () => {
    if (!selectedChat || !composer.trim() || selectedChat.pendingAcceptance) {
      return;
    }

    const nextText = composer.trim();
    setComposer('');
    setReplyTargetId(null);

    setState((previous) => {
      const nextMessage = createOutgoingTextMessage({
        id: `message-${Date.now()}`,
        senderId: previous.currentUserId,
        plaintextPreview: nextText,
        ciphertext: encryptMessage(selectedChat.id, nextText),
        timestamp: Date.now(),
        status: previous.relayConnected ? 'sent' : 'sending',
        reply_to: replyTargetId,
      });

      const packet = createRelayPacket({
        id: `relay-${Date.now()}`,
        chatId: selectedChat.id,
        senderId: previous.currentUserId,
        ciphertext: nextMessage.ciphertext,
        createdAt: 'now',
        autoDeleteAt: 'in 30m',
      });

      return {
        ...previous,
        chats: previous.chats.map((chat) =>
          chat.id === selectedChat.id ? { ...chat, messages: [...chat.messages, nextMessage] } : chat,
        ),
        relayQueue: previous.relayConnected ? enqueueRelayMessage(previous.relayQueue, packet) : previous.relayQueue,
      };
    });
  };

  const toggleReaction = (message: Message, emoji: string) => {
    setState((previous) => {
      const result = toggleReactionOnMessage(message, emoji, previous.currentUserId);
      return {
        ...previous,
        chats: previous.chats.map((chat) =>
          chat.id === selectedChat.id
            ? mergeMessageById(chat, {
                ...result.message,
                ciphertext: encryptMessage(chat.id, JSON.stringify(result.message)),
              })
            : chat,
        ),
      };
    });
  };

  const deleteMessage = (messageId: string) => {
    setState((previous) => ({
      ...previous,
      chats: previous.chats.map((chat) =>
        chat.id === selectedChat.id
          ? {
              ...chat,
              messages: chat.messages
                .filter((message) => message.id !== messageId)
                .map((message) => (message.reply_to === messageId ? { ...message, reply_to: null } : message)),
            }
          : chat,
      ),
    }));
    if (replyTargetId === messageId) {
      setReplyTargetId(null);
    }
  };

  const makeBackup = () => {
    if (!backupPassword.trim()) {
      return;
    }

    setState((previous) => ({
      ...previous,
      backups: [
        {
          id: `backup-${Date.now()}`,
          createdAt: 'Just now',
          storagePath: createBackupStorageRecord(previous.currentUserId, `${Date.now()}`),
          scope: `${previous.chats.length} chats`,
          protectedBy: 'Private password',
        },
        ...previous.backups,
      ],
    }));
  };

  if (!signedIn) {
    return (
      <SafeAreaProvider>
        <PaperProvider theme={paperTheme}>
          <AuthScreen
            authMode={authMode}
            username={username}
            password={password}
            onAuthModeChange={setAuthMode}
            onUsernameChange={setUsername}
            onPasswordChange={setPassword}
            onSubmit={() => setSignedIn(true)}
          />
        </PaperProvider>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <PaperProvider theme={paperTheme}>
        <NavigationContainer>
          <Tab.Navigator
            screenOptions={({ route }) => ({
              headerShown: false,
              tabBarStyle: styles.tabBar,
              tabBarShowLabel: false,
              tabBarIcon: ({ focused }) => {
                const iconMap = {
                  Chats: 'message-text-outline',
                  Requests: 'account-plus-outline',
                  Search: 'magnify',
                  Backup: 'account-group-outline',
                  Settings: 'cog-outline',
                } as const;

                return (
                  <View style={styles.tabItem}>
                    <MaterialCommunityIcons
                      name={iconMap[route.name as keyof typeof iconMap]}
                      size={22}
                      color={focused ? '#4f6fe7' : '#6f7887'}
                    />
                    <Text style={[styles.tabText, focused && styles.tabTextActive]}>
                      {route.name === 'Backup' ? 'Channels' : route.name.toUpperCase()}
                    </Text>
                  </View>
                );
              },
            })}>
            <Tab.Screen name="Chats">
              {() => (
                <Shell variant="chats">
                  <ChatScreen
                    state={state}
                    chats={state.chats}
                    selectedChat={selectedChat}
                    selectedChatId={selectedChatId}
                    composer={composer}
                    replyTarget={replyTarget}
                    onSelectChat={setSelectedChatId}
                    onComposerChange={setComposer}
                    onSendMessage={sendMessage}
                    onReplyToMessage={setReplyTargetId}
                    onCancelReply={() => setReplyTargetId(null)}
                    onToggleReaction={toggleReaction}
                    onDeleteMessage={deleteMessage}
                  />
                </Shell>
              )}
            </Tab.Screen>
            <Tab.Screen name="Requests">
              {() => (
                <Shell variant="requests">
                  <RequestsView
                    invites={incomingInvites}
                    users={state.users}
                    onDecline={declineInvite}
                    onAccept={acceptInvite}
                  />
                </Shell>
              )}
            </Tab.Screen>
            <Tab.Screen name="Search">
              {() => (
                <Shell variant="search">
                  <SearchView
                    searchQuery={searchQuery}
                    users={searchableUsers}
                    selectedForGroup={selectedForGroup}
                    onSearchChange={setSearchQuery}
                    onInvite={sendInvite}
                    onToggleGroupUser={(userId) =>
                      setSelectedForGroup((previous) => toggleSelectedMember(previous, userId))
                    }
                    onCreateGroup={createGroupInvite}
                  />
                </Shell>
              )}
            </Tab.Screen>
            <Tab.Screen name="Backup">
              {() => (
                <Shell variant="backup">
                  <BackupView
                    backupPassword={backupPassword}
                    backups={state.backups}
                    onPasswordChange={setBackupPassword}
                    onCreateBackup={makeBackup}
                  />
                </Shell>
              )}
            </Tab.Screen>
            <Tab.Screen name="Settings">
              {() => (
                <Shell variant="settings">
                  <SettingsView
                    relayConnected={state.relayConnected}
                    onToggleRelay={() =>
                      setState((previous) => ({
                        ...previous,
                        relayConnected: !previous.relayConnected,
                      }))
                    }
                  />
                </Shell>
              )}
            </Tab.Screen>
          </Tab.Navigator>
        </NavigationContainer>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
