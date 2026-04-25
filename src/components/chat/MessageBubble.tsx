import React from 'react';
import { Text, View } from 'react-native';

import { styles } from '@/components/ui/styles';

export function MessageBubble({
  text,
  mine,
}: {
  text: string;
  mine: boolean;
}) {
  return (
    <View style={[styles.messageBubble, mine ? styles.outgoingBubble : styles.incomingBubble]}>
      <Text style={mine ? styles.outgoingText : styles.incomingText}>{text}</Text>
    </View>
  );
}
