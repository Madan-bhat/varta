import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import React, { useMemo, useRef, useState } from 'react';
import { LayoutChangeEvent, Pressable, ScrollView, View } from 'react-native';
import {
  Button,
  Card,
  Chip,
  Divider,
  List,
  Menu,
  Portal,
  Surface,
  Text,
  TextInput,
} from 'react-native-paper';

import { getReplyTargetPreview } from '@/core/messaging/replies';
import { styles } from '@/components/ui/styles';
import { VARTA_PALETTE } from '@/config/constants';
import type { AppState, Chat, Message } from '@/types';
import { findUserById } from '@/utils/varta-state';

export function ChatsView({
  state,
  chats,
  selectedChat,
  selectedChatId,
  composer,
  replyTarget,
  onSelectChat,
  onComposerChange,
  onSendMessage,
  onReplyToMessage,
  onCancelReply,
  onToggleReaction,
  onDeleteMessage,
}: {
  state: AppState;
  chats: Chat[];
  selectedChat: Chat;
  selectedChatId: string;
  composer: string;
  replyTarget: Message | null;
  onSelectChat: (chatId: string) => void;
  onComposerChange: (value: string) => void;
  onSendMessage: () => void;
  onReplyToMessage: (messageId: string | null) => void;
  onCancelReply: () => void;
  onToggleReaction: (message: Message, emoji: string) => void;
  onDeleteMessage: (messageId: string) => void;
}) {
  const [menuMessageId, setMenuMessageId] = useState<string | null>(null);
  const [reactionPickerFor, setReactionPickerFor] = useState<string | null>(null);
  const threadRef = useRef<ScrollView>(null);
  const [messagePositions, setMessagePositions] = useState<Record<string, number>>({});
  const messageIndex = useMemo(
    () =>
      Object.fromEntries(selectedChat.messages.map((message) => [message.id, message])) as Record<
        string,
        Message
      >,
    [selectedChat.messages],
  );

  const reactionOptions = ['👍', '❤️', '😂', '🔥', '🎯'];
  const formatTimestamp = (timestamp: number) =>
    new Date(timestamp).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

  const jumpToMessage = (messageId: string | null) => {
    if (!messageId) {
      return;
    }

    const position = messagePositions[messageId];
    if (position != null) {
      threadRef.current?.scrollTo({ y: Math.max(position - 24, 0), animated: true });
    }
  };

  const registerMessagePosition = (messageId: string, event: LayoutChangeEvent) => {
    const nextY = event.nativeEvent.layout.y;
    setMessagePositions((previous) => ({ ...previous, [messageId]: nextY }));
  };

  const selectedMenuMessage = menuMessageId ? messageIndex[menuMessageId] : null;

  return (
    <View style={styles.chatLayout}>
      <View style={styles.chatListPanel}>
        <View style={styles.searchShell}>
          <MaterialCommunityIcons name="magnify" size={20} color="#a4aab5" />
          <Text style={styles.searchShellText}>Search chats, messages, or contacts</Text>
        </View>

        <View style={styles.listColumn}>
          {chats.map((chat) => (
            <Card
              key={chat.id}
              style={[styles.chatListRow, selectedChatId === chat.id && styles.chatListRowActive]}>
              <Pressable onPress={() => onSelectChat(chat.id)}>
                <List.Item
                  title={chat.title}
                  description={
                    chat.pendingAcceptance
                      ? 'Invite pending'
                      : chat.messages.at(-1)?.plaintextPreview ?? 'No messages yet'
                  }
                  left={() => (
                    <View style={styles.listAvatar}>
                      <Text style={styles.listAvatarText}>
                        {chat.kind === 'group' ? '◔' : chat.title.slice(0, 1)}
                      </Text>
                    </View>
                  )}
                  right={() => (
                    <Text style={styles.listTime}>
                      {chat.pendingAcceptance
                        ? 'Pending'
                        : chat.messages.at(-1)
                          ? formatTimestamp(chat.messages.at(-1)!.timestamp)
                          : chat.createdAt}
                    </Text>
                  )}
                />
              </Pressable>
            </Card>
          ))}
        </View>
      </View>

      <View style={styles.chatThreadPanel}>
        <View style={styles.encryptionBanner}>
          <Chip compact icon="lock" style={styles.authChip} textStyle={styles.authChipText}>
            END-TO-END ENCRYPTED
          </Chip>
        </View>

        <ScrollView ref={threadRef} contentContainerStyle={styles.chatThreadContent}>
          {selectedChat.pendingAcceptance ? (
            <Card style={styles.pendingThreadCard}>
              <Card.Content>
                <Text style={styles.pendingThreadTitle}>Invitation pending</Text>
                <Text style={styles.pendingThreadText}>
                  This conversation will open once the invite is accepted.
                </Text>
              </Card.Content>
            </Card>
          ) : (
            selectedChat.messages.map((message) => {
              const mine = message.senderId === state.currentUserId;
              const replyMessage = getReplyTargetPreview(selectedChat.messages, message.reply_to);
              return (
                <View
                  key={message.id}
                  onLayout={(event) => registerMessagePosition(message.id, event)}
                  style={[styles.threadItem, mine ? styles.threadItemRight : styles.threadItemLeft]}>
                  <Card
                    onLongPress={() => {
                      setMenuMessageId(message.id);
                      setReactionPickerFor(null);
                    }}
                    style={[styles.threadBubble, mine ? styles.threadBubbleMine : styles.threadBubbleTheirs]}>
                    <Card.Content>
                      {message.reply_to ? (
                        <Pressable onPress={() => jumpToMessage(message.reply_to)}>
                          <Surface style={styles.replyPreviewBlock}>
                            <Text style={styles.replyPreviewAuthor}>
                              {replyMessage
                                ? findUserById(state.users, replyMessage.senderId)?.displayName ??
                                  'Message unavailable'
                                : 'Message unavailable'}
                            </Text>
                            <Text style={styles.replyPreviewText}>
                              {replyMessage?.plaintextPreview ?? 'Message unavailable'}
                            </Text>
                          </Surface>
                        </Pressable>
                      ) : null}
                      <Text style={mine ? styles.threadBubbleTextMine : styles.threadBubbleTextTheirs}>
                        {message.plaintextPreview}
                      </Text>
                      {!!message.fileUrl && <Text style={styles.threadAttachmentText}>Shared an attachment</Text>}
                    </Card.Content>
                  </Card>

                  {Object.entries(message.reactions).length ? (
                    <View style={styles.reactionStrip}>
                      {Object.entries(message.reactions).map(([emoji, userIds]) => (
                        <Chip
                          key={emoji}
                          compact
                          selected={userIds.includes(state.currentUserId)}
                          style={styles.reactionChipSoft}
                          onPress={() => onToggleReaction(message, emoji)}>
                          {emoji} {userIds.length}
                        </Chip>
                      ))}
                    </View>
                  ) : null}

                  <Text style={styles.threadTime}>{formatTimestamp(message.timestamp)}</Text>
                </View>
              );
            })
          )}
        </ScrollView>

        <View style={styles.chatComposerDock}>
          {replyTarget ? (
            <Surface style={styles.replyComposerSurface}>
              <View style={styles.replyComposerTop}>
                <Text style={styles.replyComposerTitle}>
                  Replying to {findUserById(state.users, replyTarget.senderId)?.displayName ?? 'Someone'}
                </Text>
                <Button compact onPress={onCancelReply}>
                  Cancel
                </Button>
              </View>
              <Text style={styles.replyComposerBody}>{replyTarget.plaintextPreview}</Text>
            </Surface>
          ) : null}

          <View style={styles.chatComposerRow}>
            <Pressable onPress={() => null} style={styles.iconOnlyButton}>
              <MaterialCommunityIcons name="paperclip" size={20} color="#697284" />
            </Pressable>
            <TextInput
              mode="flat"
              value={composer}
              onChangeText={onComposerChange}
              placeholder="Type a message..."
              style={styles.chatComposerInput}
              underlineColor="transparent"
              activeUnderlineColor="transparent"
              multiline
              textColor={VARTA_PALETTE.text}
            />
            <Button mode="contained" compact onPress={onSendMessage} disabled={selectedChat.pendingAcceptance}>
              <MaterialCommunityIcons name="send" size={18} color="#ffffff" />
            </Button>
          </View>
        </View>

        <Portal>
          <Menu
            visible={!!menuMessageId}
            onDismiss={() => setMenuMessageId(null)}
            anchor={<View style={styles.hiddenMenuAnchor} />}>
            <Menu.Item
              onPress={() => {
                if (selectedMenuMessage) {
                  onReplyToMessage(selectedMenuMessage.id);
                }
                setMenuMessageId(null);
              }}
              title="Reply"
            />
            <Menu.Item
              onPress={() => {
                setReactionPickerFor(menuMessageId);
                setMenuMessageId(null);
              }}
              title="React"
            />
            <Menu.Item onPress={() => setMenuMessageId(null)} title="Copy" />
            <Divider />
            <Menu.Item
              onPress={() => {
                if (menuMessageId) {
                  onDeleteMessage(menuMessageId);
                }
                setMenuMessageId(null);
              }}
              title="Delete"
            />
          </Menu>
          <Menu
            visible={!!reactionPickerFor}
            onDismiss={() => setReactionPickerFor(null)}
            anchor={<View style={styles.hiddenMenuAnchor} />}>
            {reactionOptions.map((emoji) => (
              <Menu.Item
                key={emoji}
                onPress={() => {
                  const message = reactionPickerFor ? messageIndex[reactionPickerFor] : null;
                  if (message) {
                    onToggleReaction(message, emoji);
                  }
                  setReactionPickerFor(null);
                }}
                title={emoji}
              />
            ))}
          </Menu>
        </Portal>
      </View>
    </View>
  );
}
