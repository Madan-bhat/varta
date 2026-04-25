import type { TabKey } from '@/types';

export const VARTA_PALETTE = {
  bg: '#101418',
  surface: '#151b20',
  surfaceRaised: '#1c242b',
  surfaceMuted: '#202a33',
  surfaceSoft: '#2a3641',
  primary: '#93c5fd',
  primaryStrong: '#60a5fa',
  text: '#f3f7fb',
  textMuted: '#9da9b4',
  success: '#8dd8b0',
  warning: '#f5cf7d',
  danger: '#f29d9d',
  outline: '#2f3b45',
} as const;

export const TAB_ITEMS: Array<{ key: TabKey; label: string }> = [
  { key: 'chats', label: 'Chats' },
  { key: 'search', label: 'Search' },
  { key: 'requests', label: 'Requests' },
  { key: 'backup', label: 'Backup' },
  { key: 'settings', label: 'Settings' },
];
