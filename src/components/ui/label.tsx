import React from 'react';
import { Text } from 'react-native';

import { styles } from '@/components/ui/styles';

export function Label({ children }: { children: React.ReactNode }) {
  return <Text style={styles.inputLabel}>{children}</Text>;
}
