create extension if not exists "pgcrypto";

create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  username text not null unique,x
  created_at timestamptz not null default now()
);

create table if not exists public.invites (
  id uuid primary key default gen_random_uuid(),
  from_user uuid not null references public.users(id) on delete cascade,
  to_user uuid not null references public.users(id) on delete cascade,
  chat_id uuid,
  status text not null check (status in ('pending', 'accepted', 'declined')),
  created_at timestamptz not null default now()
);

create table if not exists public.chats (
  id uuid primary key default gen_random_uuid(),
  is_group boolean not null default false,
  title text,
  created_at timestamptz not null default now()
);

create table if not exists public.chat_members (
  chat_id uuid not null references public.chats(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  role text not null default 'member' check (role in ('owner', 'member')),
  status text not null default 'pending' check (status in ('pending', 'accepted')),
  created_at timestamptz not null default now(),
  primary key (chat_id, user_id)
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  chat_id uuid not null references public.chats(id) on delete cascade,
  sender_id uuid not null references public.users(id) on delete cascade,
  ciphertext text not null,
  created_at timestamptz not null default now(),
  delete_after timestamptz not null default (now() + interval '30 minutes')
);

alter table public.users enable row level security;
alter table public.invites enable row level security;
alter table public.chats enable row level security;
alter table public.chat_members enable row level security;
alter table public.messages enable row level security;

create policy "users_public_read_username"
on public.users
for select
using (true);

create policy "users_self_update"
on public.users
for update
using (auth.uid() = id)
with check (auth.uid() = id);

create policy "invites_sender_receiver_read"
on public.invites
for select
using (auth.uid() in (from_user, to_user));

create policy "invites_sender_insert"
on public.invites
for insert
with check (auth.uid() = from_user);

create policy "invites_receiver_update_only"
on public.invites
for update
using (auth.uid() = to_user)
with check (auth.uid() = to_user);

create policy "members_read_member_rows"
on public.chat_members
for select
using (
  exists (
    select 1
    from public.chat_members viewer
    where viewer.chat_id = chat_members.chat_id
      and viewer.user_id = auth.uid()
      and viewer.status = 'accepted'
  )
);

create policy "members_insert_own_rows"
on public.chat_members
for insert
with check (auth.uid() = user_id);

create policy "messages_member_read"
on public.messages
for select
using (
  exists (
    select 1
    from public.chat_members member
    where member.chat_id = messages.chat_id
      and member.user_id = auth.uid()
      and member.status = 'accepted'
  )
);

create policy "messages_member_write"
on public.messages
for insert
with check (
  auth.uid() = sender_id
  and exists (
    select 1
    from public.chat_members member
    where member.chat_id = messages.chat_id
      and member.user_id = auth.uid()
      and member.status = 'accepted'
  )
);
