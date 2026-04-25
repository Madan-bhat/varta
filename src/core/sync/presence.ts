export function getRelayStatusLabel(connected: boolean) {
  return connected ? 'Relay connected' : 'Offline queue active';
}
