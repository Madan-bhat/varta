import React from 'react';
import { View } from 'react-native';
import { Button, Card, Text } from 'react-native-paper';

import { styles } from '@/components/ui/styles';

export function SettingsView({
  relayConnected,
  onToggleRelay,
}: {
  relayConnected: boolean;
  onToggleRelay: () => void;
}) {
  return (
    <View style={styles.cleanScreen}>
      <Text style={styles.screenTitle}>Settings</Text>
      <Text style={styles.screenSubtitle}>Quiet controls for how Varta feels on this device.</Text>

      {[
        ['Identity', 'Username'],
        ['Messages', 'Saved on this device first'],
        ['Attachments', 'Private by default'],
        ['Connection', relayConnected ? 'Online' : 'Offline'],
      ].map(([label, value]) => (
        <Card key={label} style={styles.simpleInfoCard}>
          <Card.Content>
            <Text style={styles.requestName}>{label}</Text>
            <Text style={styles.requestHint}>{value}</Text>
          </Card.Content>
        </Card>
      ))}

      <Button mode="outlined" onPress={onToggleRelay} style={styles.groupButton}>
        {relayConnected ? 'Go offline' : 'Reconnect'}
      </Button>
    </View>
  );
}
