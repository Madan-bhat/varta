import React from 'react';
import { Text, View } from 'react-native';

import { styles } from '@/components/ui/styles';

export function Header({
  deviceName,
  relayLabel,
}: {
  deviceName: string;
  relayLabel: string;
}) {
  return (
    <View style={styles.topBar}>
      <View>
        <Text style={styles.brandEyebrow}>Varta</Text>
        <Text style={styles.topTitle}>Calm private messaging</Text>
      </View>
      <View style={styles.topMeta}>
        <Text style={styles.topMetaText}>{deviceName}</Text>
        <Text style={styles.topMetaSubtext}>{relayLabel}</Text>
      </View>
    </View>
  );
}
