export type InviteStatus = 'pending' | 'accepted' | 'declined';

export type Invite = {
  id: string;
  fromUser: string;
  toUser: string;
  status: InviteStatus;
  createdAt: string;
  chatId?: string;
};
