import { useState } from 'react';

import type { TabKey } from '@/types';

export function useInviteStore() {
  const [activeTab, setActiveTab] = useState<TabKey>('chats');

  return {
    activeTab,
    setActiveTab,
  };
}
