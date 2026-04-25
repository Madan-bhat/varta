import React from 'react';
import { View } from 'react-native';
import { Button, Card, Text, TextInput } from 'react-native-paper';

import { styles } from '@/components/ui/styles';
import type { BackupRecord } from '@/types';

export function BackupView({
  backupPassword,
  backups,
  onPasswordChange,
  onCreateBackup,
}: {
  backupPassword: string;
  backups: BackupRecord[];
  onPasswordChange: (value: string) => void;
  onCreateBackup: () => void;
}) {
  return (
    <View style={styles.cleanScreen}>
      <Text style={styles.screenTitle}>Backup</Text>
      <Text style={styles.screenSubtitle}>Keep a private backup you can restore later.</Text>
      <TextInput
        mode="outlined"
        label="Backup password"
        value={backupPassword}
        onChangeText={onPasswordChange}
        secureTextEntry
        style={styles.searchInput}
      />
      <Button mode="contained" onPress={onCreateBackup} style={styles.groupButton}>
        Create backup
      </Button>
      <View style={styles.listColumn}>
        {backups.map((backup) => (
          <Card key={backup.id} style={styles.simpleInfoCard}>
            <Card.Content>
              <Text style={styles.personName}>{backup.createdAt}</Text>
              <Text style={styles.personHandle}>{backup.scope}</Text>
            </Card.Content>
          </Card>
        ))}
      </View>
    </View>
  );
}
