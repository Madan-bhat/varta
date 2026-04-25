import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import React from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Card, Chip, Text, TextInput } from 'react-native-paper';

import { styles } from '@/components/ui/styles';
import type { AuthMode } from '@/types';

export function AuthScreen({
  authMode,
  username,
  password,
  onAuthModeChange,
  onUsernameChange,
  onPasswordChange,
  onSubmit,
}: {
  authMode: AuthMode;
  username: string;
  password: string;
  onAuthModeChange: (mode: AuthMode) => void;
  onUsernameChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onSubmit: () => void;
}) {
  return (
    <SafeAreaView style={styles.safeAreaLight}>
      <ScrollView contentContainerStyle={styles.authScreen}>
        <View style={styles.authBrandRow}>
          <MaterialCommunityIcons name="shield-half-full" size={20} color="#5d667d" />
          <Text style={styles.authBrandText}>SENTINEL</Text>
        </View>

        <View style={styles.authHero}>
          <Chip icon="lock" style={styles.authChip} textStyle={styles.authChipText}>
            ENCRYPTED SESSION
          </Chip>
          <Text style={styles.authHeadline}>Welcome Back</Text>
          <Text style={styles.authSubhead}>Private messaging with end-to-end encryption.</Text>
        </View>

        <Card style={styles.authCard}>
          <Card.Content style={styles.authCardContent}>
            <Text style={styles.authLabel}>Username</Text>
            <TextInput
              mode="flat"
              value={username}
              onChangeText={onUsernameChange}
              placeholder="Enter your username"
              left={<TextInput.Icon icon="account" />}
              style={styles.authInput}
              underlineColor="transparent"
              activeUnderlineColor="transparent"
            />

            <View style={styles.authPasswordHeader}>
              <Text style={styles.authLabel}>Password</Text>
              <Button compact onPress={() => null} labelStyle={styles.authForgot}>
                Forgot?
              </Button>
            </View>
            <TextInput
              mode="flat"
              value={password}
              onChangeText={onPasswordChange}
              placeholder="••••••••"
              secureTextEntry
              left={<TextInput.Icon icon="key-variant" />}
              right={<TextInput.Icon icon="eye-off" />}
              style={styles.authInput}
              underlineColor="transparent"
              activeUnderlineColor="transparent"
            />

            <Button
              mode="contained"
              onPress={onSubmit}
              style={styles.authPrimaryButton}
              labelStyle={styles.authPrimaryLabel}
              icon="arrow-right">
              {authMode === 'login' ? 'Login' : 'Create account'}
            </Button>

            <Button
              mode="outlined"
              onPress={() => onAuthModeChange(authMode === 'login' ? 'create' : 'login')}
              style={styles.authSecondaryButton}
              labelStyle={styles.authSecondaryLabel}>
              {authMode === 'login' ? 'Create account' : 'Back to login'}
            </Button>
          </Card.Content>
        </Card>

        <Text style={styles.authFooter}>Protected by Sentinel Core Encryption</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
