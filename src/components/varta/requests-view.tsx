import React, { useState } from 'react';
import { View } from 'react-native';
import { Button, Card, SegmentedButtons, Text } from 'react-native-paper';

import { styles } from '@/components/ui/styles';
import type { Invite, User } from '@/types';

export function RequestsView({
  invites,
  users,
  onDecline,
  onAccept,
}: {
  invites: Invite[];
  users: User[];
  onDecline: (inviteId: string) => void;
  onAccept: (inviteId: string) => void;
}) {
  const [tab, setTab] = useState('incoming');

  return (
    <View style={styles.cleanScreen}>
      <SegmentedButtons
        value={tab}
        onValueChange={setTab}
        buttons={[
          { value: 'incoming', label: 'Incoming' },
          { value: 'sent', label: 'Sent' },
        ]}
        style={styles.requestsSegment}
      />

      <View style={styles.listColumn}>
        {invites.map((invite) => {
          const sender = users.find((user) => user.id === invite.fromUser);
          return (
            <Card key={invite.id} style={styles.requestCard}>
              <Card.Content style={styles.requestCardInner}>
                <View style={styles.personIdentity}>
                  <View style={styles.requestAvatar}>
                    <Text style={styles.requestAvatarText}>
                      {(sender?.username ?? '?').slice(0, 1).toUpperCase()}
                    </Text>
                  </View>
                  <View>
                    <Text style={styles.requestName}>@{sender?.username}</Text>
                    <Text style={styles.requestHint}>Wants to connect</Text>
                  </View>
                </View>
                <View style={styles.requestButtons}>
                  <Button mode="outlined" compact onPress={() => onDecline(invite.id)}>
                    ×
                  </Button>
                  <Button mode="contained" compact onPress={() => onAccept(invite.id)}>
                    Accept
                  </Button>
                </View>
              </Card.Content>
            </Card>
          );
        })}
      </View>
    </View>
  );
}
