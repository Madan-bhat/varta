import { StyleSheet } from 'react-native';

import { VARTA_PALETTE as palette } from '@/config/constants';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: palette.bg,
  },
  safeAreaLight: {
    flex: 1,
    backgroundColor: '#f6f8fb',
  },
  hiddenMenuAnchor: {
    width: 1,
    height: 1,
  },

  authScreen: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 36,
  },
  authBrandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 10,
  },
  authBrandText: {
    color: '#454d5d',
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  authHero: {
    alignItems: 'center',
    paddingTop: 72,
    paddingBottom: 28,
    gap: 14,
  },
  authChip: {
    backgroundColor: '#dfe8fb',
  },
  authChipText: {
    color: '#67728c',
    fontWeight: '700',
    fontSize: 12,
  },
  authHeadline: {
    color: '#394048',
    fontSize: 34,
    fontWeight: '300',
  },
  authSubhead: {
    color: '#7a838d',
    fontSize: 16,
    textAlign: 'center',
  },
  authCard: {
    backgroundColor: '#f0f4f8',
    borderRadius: 18,
    elevation: 0,
  },
  authCardContent: {
    gap: 16,
    paddingVertical: 18,
  },
  authLabel: {
    color: '#4f5660',
    fontSize: 14,
    fontWeight: '600',
  },
  authInput: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
  },
  authPasswordHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  authForgot: {
    color: '#76809a',
    fontSize: 13,
  },
  authPrimaryButton: {
    borderRadius: 28,
    backgroundColor: '#687189',
    paddingVertical: 6,
    marginTop: 10,
  },
  authPrimaryLabel: {
    color: '#f5f7fb',
    fontSize: 16,
    fontWeight: '600',
  },
  authSecondaryButton: {
    borderRadius: 20,
    borderColor: '#d7dde7',
    paddingVertical: 4,
  },
  authSecondaryLabel: {
    color: '#596274',
    fontSize: 16,
    fontWeight: '600',
  },
  infoCard: {
    backgroundColor: 'transparent',
    elevation: 0,
  },
  infoLabel: {
    color: '#4f5660',
    fontSize: 14,
    fontWeight: '600',
  },
  infoText: {
    color: '#7a838d',
    fontSize: 14,
    lineHeight: 20,
  },
  authFooter: {
    marginTop: 'auto',
    paddingTop: 72,
    textAlign: 'center',
    color: '#a0a6b0',
    fontSize: 13,
  },

  appShell: {
    flex: 1,
    backgroundColor: '#f7f9fb',
  },
  topAvatarBadge: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#17313c',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topAvatarBadgeText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
  chatHeaderAvatar: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#2d3948',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatHeaderAvatarText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
  topBar: {
    minHeight: 64,
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  content: {
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 120,
  },

  cleanScreen: {
    gap: 18,
  },
  screenTitle: {
    color: '#2d343b',
    fontSize: 26,
    fontWeight: '300',
    marginTop: 6,
  },
  screenSubtitle: {
    color: '#8b929c',
    fontSize: 14,
    lineHeight: 20,
  },
  sectionEyebrow: {
    color: '#b1b6be',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  searchInput: {
    backgroundColor: '#ffffff',
  },
  listColumn: {
    gap: 12,
  },
  personRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  personIdentity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    flex: 1,
  },
  personAvatarCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#131922',
    alignItems: 'center',
    justifyContent: 'center',
  },
  personAvatarText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
  personName: {
    color: '#3d444b',
    fontSize: 18,
    fontWeight: '500',
  },
  personHandle: {
    color: '#9198a2',
    fontSize: 14,
  },
  personActionButton: {
    borderRadius: 10,
  },
  searchEmptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
    gap: 8,
  },
  searchEmptyIcon: {
    color: '#c5c9cf',
    fontSize: 34,
  },
  searchEmptyTitle: {
    color: '#676e78',
    fontSize: 20,
    fontWeight: '500',
  },
  searchEmptyBody: {
    color: '#a1a7b1',
    fontSize: 14,
    textAlign: 'center',
    maxWidth: 280,
    lineHeight: 20,
  },
  groupButton: {
    borderRadius: 14,
  },

  requestsSegment: {
    marginTop: 8,
  },
  requestCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    elevation: 0,
  },
  requestCardInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  requestAvatar: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#223142',
    alignItems: 'center',
    justifyContent: 'center',
  },
  requestAvatarText: {
    color: '#f5f7fb',
    fontSize: 18,
    fontWeight: '700',
  },
  requestName: {
    color: '#4b5360',
    fontSize: 18,
    fontWeight: '600',
  },
  requestHint: {
    color: '#8b919b',
    fontSize: 14,
  },
  requestButtons: {
    flexDirection: 'row',
    gap: 10,
  },

  simpleInfoCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    elevation: 0,
  },

  chatLayout: {
    gap: 18,
  },
  chatListPanel: {
    gap: 14,
  },
  searchShell: {
    height: 48,
    borderRadius: 10,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e4e8ef',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    gap: 10,
  },
  searchShellText: {
    color: '#a1a8b2',
    fontSize: 15,
  },
  chatListRow: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    elevation: 0,
    borderWidth: 1,
    borderColor: '#e4e8ef',
  },
  chatListRowActive: {
    borderLeftWidth: 4,
    borderLeftColor: '#616b84',
  },
  listAvatar: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#e7ecf2',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  listAvatarText: {
    color: '#5b6472',
    fontSize: 18,
    fontWeight: '700',
  },
  chatAvatar: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#e7ecf2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatAvatarText: {
    color: '#5b6472',
    fontSize: 18,
    fontWeight: '700',
  },
  listTime: {
    color: '#838b96',
    fontSize: 12,
    marginTop: 8,
  },

  chatThreadPanel: {
    backgroundColor: '#f7f9fb',
  },
  encryptionBanner: {
    alignItems: 'center',
    paddingBottom: 18,
    paddingTop: 4,
  },
  chatThreadContent: {
    gap: 14,
    paddingBottom: 16,
  },
  pendingThreadCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    elevation: 0,
  },
  pendingThreadTitle: {
    color: '#444b54',
    fontSize: 17,
    fontWeight: '600',
  },
  pendingThreadText: {
    color: '#8a9199',
    fontSize: 14,
    marginTop: 4,
  },
  threadItem: {
    gap: 4,
  },
  threadItemLeft: {
    alignItems: 'flex-start',
  },
  threadItemRight: {
    alignItems: 'flex-end',
  },
  threadBubble: {
    maxWidth: '92%',
    borderRadius: 8,
    elevation: 0,
  },
  threadBubbleMine: {
    backgroundColor: '#687189',
  },
  threadBubbleTheirs: {
    backgroundColor: '#e4ebef',
  },
  threadBubbleTextMine: {
    color: '#f5f7fb',
    fontSize: 16,
    lineHeight: 24,
  },
  threadBubbleTextTheirs: {
    color: '#46505a',
    fontSize: 16,
    lineHeight: 24,
  },
  threadAttachmentText: {
    marginTop: 8,
    color: '#7c8697',
    fontSize: 13,
  },
  threadTime: {
    color: '#7a818c',
    fontSize: 12,
    paddingHorizontal: 4,
  },
  replyPreviewBlock: {
    backgroundColor: 'rgba(255,255,255,0.35)',
    borderRadius: 8,
    padding: 8,
    marginBottom: 8,
  },
  replyPreviewAuthor: {
    color: '#5e6b86',
    fontSize: 12,
    fontWeight: '700',
  },
  replyPreviewText: {
    color: '#6d7682',
    fontSize: 12,
    marginTop: 2,
  },
  reactionStrip: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  reactionChipSoft: {
    backgroundColor: '#eef2f7',
  },
  chatComposerDock: {
    gap: 10,
    paddingTop: 10,
  },
  replyComposerSurface: {
    backgroundColor: '#eef2f7',
    borderRadius: 12,
    padding: 10,
    elevation: 0,
  },
  replyComposerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  replyComposerTitle: {
    color: '#5e6a80',
    fontSize: 12,
    fontWeight: '700',
  },
  replyComposerBody: {
    color: '#58606a',
    fontSize: 13,
    marginTop: 4,
  },
  chatComposerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e4e8ef',
    paddingHorizontal: 6,
    paddingVertical: 4,
  },
  iconOnlyButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatComposerInput: {
    flex: 1,
    backgroundColor: 'transparent',
  },

  summaryCard: {
    backgroundColor: '#ffffff',
  },
  summaryTitle: {
    color: '#7a838d',
  },
  summaryValue: {
    color: palette.text,
  },
  summaryDetail: {
    color: '#9198a2',
  },

  tabBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#f7f9fb',
    borderTopWidth: 1,
    borderTopColor: '#e6eaf0',
    paddingTop: 8,
    paddingBottom: 24,
  },
  tabItem: {
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
  },
  tabItemActive: {},
  tabText: {
    color: '#7a8290',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.7,
    textTransform: 'uppercase',
  },
  tabTextActive: {
    color: '#4f6fe7',
  },

  brandEyebrow: {
    color: palette.primary,
  },
  heroCard: {
    backgroundColor: '#ffffff',
  },
  heroTitle: {
    color: palette.text,
  },
  heroBody: {
    color: palette.textMuted,
  },
  inlinePills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  card: {
    backgroundColor: '#ffffff',
  },
  cardContent: {
    gap: 12,
  },
  sectionHeader: {
    gap: 4,
  },
  sectionTitle: {
    color: '#353d45',
    fontSize: 18,
    fontWeight: '700',
  },
  sectionSubtitle: {
    color: '#8d95a0',
    fontSize: 13,
    lineHeight: 18,
  },
  chatText: {
    flex: 1,
  },
  chatTitle: {
    color: '#3d444b',
    fontSize: 15,
    fontWeight: '700',
  },
  chatSnippet: {
    color: '#8b929c',
    fontSize: 13,
    lineHeight: 18,
  },
  chatMeta: {
    color: '#8b929c',
    fontSize: 12,
  },
  memberCard: {
    display: 'none',
  },
  memberRow: {
    display: 'none',
  },
  memberName: {
    color: '#3d444b',
  },
  memberMeta: {
    color: '#8b929c',
  },
  screenCard: {
    backgroundColor: 'transparent',
    elevation: 0,
  },
  supportingText: {
    color: '#8b929c',
  },
  searchRow: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    elevation: 0,
  },
  searchCardContent: {
    gap: 12,
  },
  searchActions: {
    flexDirection: 'row',
    gap: 10,
  },
  requestRow: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    elevation: 0,
  },
  backupRow: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    elevation: 0,
  },
  backupCardContent: {
    gap: 10,
  },
  requestCardContent: {
    gap: 14,
  },
  settingRow: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    elevation: 0,
  },
  settingKey: {
    color: '#46505a',
    fontSize: 15,
    fontWeight: '700',
  },
  settingValue: {
    color: '#8b929c',
    fontSize: 14,
    marginTop: 4,
  },
  secondaryButtonText: {
    color: '#5a6270',
  },
  searchIdentity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  pill: {
    backgroundColor: '#eef2f7',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  pillPrimary: {
    backgroundColor: '#dfe8fb',
  },
  pillWarning: {
    backgroundColor: '#f2e7c8',
  },
  pillText: {
    color: '#596274',
    fontSize: 11,
    fontWeight: '700',
  },
  messageWrap: {},
  messageRight: {},
  messageLeft: {},
  messageBubble: {},
  incomingBubble: {},
  outgoingBubble: {},
  incomingText: {},
  outgoingText: {},
  fileMeta: {},
  cipherMeta: {},
  messageStatus: {},
  composerCard: {},
  composerInput: {},
  twoColumn: {},
  sideColumn: {},
  mainColumn: {},
  placeholderCard: {},
  placeholderTitle: {},
  placeholderBody: {},
  threadCard: {},
  threadScroll: {},
  topTitle: {},
  topMeta: {},
  topMetaText: {},
  topMetaSubtext: {},
  summaryRow: {},
  chatHeader: {},
  reactionRow: {},
  reactionChip: {},
  replyBlock: {},
  replySender: {},
  replySnippet: {},
  replyComposerCard: {},
  replyComposerHeader: {},
  replyComposerLabel: {},
  replyComposerSnippet: {},
  primaryButton: {},
  primaryButtonSmall: {},
  disabledButton: {},
  primaryButtonText: {},
  segmentRow: {},
  segmentButton: {},
  segmentButtonActive: {},
  segmentText: {},
  segmentTextActive: {},
  inputLabel: {},
  input: {},
});
