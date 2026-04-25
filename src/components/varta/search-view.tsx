import React from 'react';
import { Pressable, View } from 'react-native';
import { Button, Text, TextInput } from 'react-native-paper';

import { styles } from '@/components/ui/styles';
import type { User } from '@/types';

export function SearchView({
  searchQuery,
  users,
  selectedForGroup,
  onSearchChange,
  onInvite,
  onToggleGroupUser,
  onCreateGroup,
}: {
  searchQuery: string;
  users: User[];
  selectedForGroup: string[];
  onSearchChange: (value: string) => void;
  onInvite: (userId: string) => void;
  onToggleGroupUser: (userId: string) => void;
  onCreateGroup: () => void;
}) {
  return (
    <View style={styles.cleanScreen}>
      <Text style={styles.screenTitle}>Find People</Text>
      <Text style={styles.screenSubtitle}>
        Search by username or name. This is how others will find you.
      </Text>

      <TextInput
        mode="outlined"
        value={searchQuery}
        onChangeText={onSearchChange}
        placeholder="Search..."
        left={<TextInput.Icon icon="magnify" />}
        style={styles.searchInput}
      />

      <Text style={styles.sectionEyebrow}>LIVE RESULTS</Text>
      <View style={styles.listColumn}>
        {users.slice(0, 4).map((user) => {
          const selected = selectedForGroup.includes(user.id);
          return (
            <Pressable key={user.id} style={styles.personRow} onPress={() => onToggleGroupUser(user.id)}>
              <View style={styles.personIdentity}>
                <View style={styles.personAvatarCircle}>
                  <Text style={styles.personAvatarText}>{user.displayName.slice(0, 1)}</Text>
                </View>
                <View>
                  <Text style={styles.personName}>{user.displayName}</Text>
                  <Text style={styles.personHandle}>@{user.username}</Text>
                </View>
              </View>
              <Button
                mode={selected ? 'contained-tonal' : 'outlined'}
                compact
                onPress={() => (selected ? onToggleGroupUser(user.id) : onInvite(user.id))}
                style={styles.personActionButton}>
                {selected ? 'Selected' : 'Invite'}
              </Button>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.searchEmptyState}>
        <Text style={styles.searchEmptyIcon}>⌕</Text>
        <Text style={styles.searchEmptyTitle}>No users found</Text>
        <Text style={styles.searchEmptyBody}>
          We couldn't find anyone matching that search. Try a different username.
        </Text>
      </View>

      <Button
        mode="contained"
        disabled={selectedForGroup.length < 2}
        onPress={onCreateGroup}
        style={styles.groupButton}>
        Create group invite
      </Button>
    </View>
  );
}
