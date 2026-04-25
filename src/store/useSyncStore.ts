import { useState } from 'react';

import { initialState } from '@/utils/seed';

export function useSyncStore() {
  const [relayConnected, setRelayConnected] = useState(initialState.relayConnected);

  return {
    relayConnected,
    setRelayConnected,
  };
}
