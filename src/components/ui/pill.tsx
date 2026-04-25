import React from 'react';
import { Text, View } from 'react-native';

import { styles } from '@/components/ui/styles';
import type { PillTone } from '@/types';

export function Pill({ label, tone }: { label: string; tone: PillTone }) {
  return (
    <View
      style={[
        styles.pill,
        tone === 'primary' && styles.pillPrimary,
        tone === 'warning' && styles.pillWarning,
      ]}>
      <Text style={styles.pillText}>{label}</Text>
    </View>
  );
}
