import React from 'react';
import { TextInput } from 'react-native';

import { VARTA_PALETTE } from '@/config/constants';
import { styles } from '@/components/ui/styles';

export function Composer({
  value,
  onChangeText,
}: {
  value: string;
  onChangeText: (value: string) => void;
}) {
  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder="Write locally, sync later"
      placeholderTextColor={VARTA_PALETTE.textMuted}
      style={styles.composerInput}
      multiline
    />
  );
}
