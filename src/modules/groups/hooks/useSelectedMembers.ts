export function toggleSelectedMember(selected: string[], userId: string) {
  return selected.includes(userId)
    ? selected.filter((item) => item !== userId)
    : [...selected, userId];
}
