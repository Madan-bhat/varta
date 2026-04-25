import { useState } from 'react';

import type { AuthMode } from '@/types';

export function useAuthStore() {
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [signedIn, setSignedIn] = useState(false);
  const [username, setUsername] = useState('madan');
  const [password, setPassword] = useState('quiet-device');

  return {
    authMode,
    password,
    setAuthMode,
    setPassword,
    setSignedIn,
    setUsername,
    signedIn,
    username,
  };
}
