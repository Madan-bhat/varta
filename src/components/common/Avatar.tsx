import React from 'react';
import { Text, View } from 'react-native';

import { styles } from '@/components/ui/styles';

export function Avatar({ label }: { label: string }) {
  return (
    <View style={styles.chatAvatar}>
      <Text style={styles.chatAvatarText}>{label}</Text>
    </View>
  );
}
