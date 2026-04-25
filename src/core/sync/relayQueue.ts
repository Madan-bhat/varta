import type { RelayMessage } from '@/types';

export function enqueueRelayMessage(queue: RelayMessage[], packet: RelayMessage) {
  return [packet, ...queue];
}
