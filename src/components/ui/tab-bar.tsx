import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { tabItems } from '@/constants/varta-config';
import { styles } from '@/components/ui/styles';
import type { TabKey } from '@/types';

export function TabBar({
  activeTab,
  onTabChange,
}: {
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
}) {
  return (
    <View style={styles.tabBar}>
      {tabItems.map((item) => (
        <Pressable
          key={item.key}
          style={[styles.tabItem, activeTab === item.key && styles.tabItemActive]}
          onPress={() => onTabChange(item.key)}>
          <Text style={[styles.tabText, activeTab === item.key && styles.tabTextActive]}>
            {item.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
