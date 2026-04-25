import { useState } from 'react';

export function useChatStore() {
  const [selectedChatId, setSelectedChatId] = useState('chat-julian');
  const [composer, setComposer] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [backupPassword, setBackupPassword] = useState('vault-passphrase');
  const [selectedForGroup, setSelectedForGroup] = useState<string[]>([]);

  return {
    backupPassword,
    composer,
    searchQuery,
    selectedChatId,
    selectedForGroup,
    setBackupPassword,
    setComposer,
    setSearchQuery,
    setSelectedChatId,
    setSelectedForGroup,
  };
}
