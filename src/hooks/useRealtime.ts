import { subscribeToRealtime } from '@/services/supabase/realtime';

export function useRealtime() {
  return subscribeToRealtime();
}
