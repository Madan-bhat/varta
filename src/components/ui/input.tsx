import React from 'react';
import { TextInput } from 'react-native';

import { VARTA_PALETTE as palette } from '@/config/constants';
import { styles } from '@/components/ui/styles';

export function Input({
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
}: {
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  secureTextEntry?: boolean;
}) {
  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={palette.textMuted}
      secureTextEntry={secureTextEntry}
      style={styles.input}
    />
  );
}
