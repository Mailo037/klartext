-- Klartext — Supabase schema v1
-- Run this in Supabase SQL editor to initialize the database

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ─── Users ─────────────────────────────────────────────────────
create table if not exists profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  age int,
  city text,
  profession text,
  monthly_income numeric(10,2),
  primary_goal text check (primary_goal in ('apartment', 'buffer', 'debt', 'retirement', 'other')),
  goal_target numeric(10,2),
  goal_current numeric(10,2) default 0,
  goal_date date,
  lang text default 'de' check (lang in ('de', 'en', 'fr', 'es')),
  theme text default 'dark' check (theme in ('light', 'dark', 'system')),
  plan text default 'free' check (plan in ('free', 'pro')),
  stripe_customer_id text unique,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Row Level Security
alter table profiles enable row level security;
create policy "Users can view own profile"
  on profiles for select using (auth.uid() = id);
create policy "Users can update own profile"
  on profiles for update using (auth.uid() = id);

-- ─── Bank Accounts ──────────────────────────────────────────────
create table if not exists bank_accounts (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  institution text not null,
  account_name text not null,
  account_type text default 'checking' check (account_type in ('checking', 'savings', 'credit', 'investment')),
  balance numeric(12,2) default 0,
  currency text default 'EUR',
  -- finAPI / Tink OAuth token (encrypted at rest by Supabase)
  provider_account_id text,
  last_synced_at timestamptz,
  status text default 'active' check (status in ('active', 'expired', 'error')),
  created_at timestamptz default now()
);

alter table bank_accounts enable row level security;
create policy "Users can manage own accounts"
  on bank_accounts for all using (auth.uid() = user_id);

-- ─── Transactions ───────────────────────────────────────────────
create table if not exists transactions (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  account_id uuid references bank_accounts(id) on delete cascade not null,
  external_id text unique, -- finAPI/Tink transaction ID
  amount numeric(12,2) not null, -- negative = debit, positive = credit
  currency text default 'EUR',
  merchant text,
  category text,
  subcategory text,
  booked_at date not null,
  is_recurring boolean default false,
  is_transfer boolean default false, -- internal transfer between own accounts
  user_category_override text, -- user's manual recategorization
  flagged boolean default false,
  created_at timestamptz default now()
);

alter table transactions enable row level security;
create policy "Users can view own transactions"
  on transactions for select using (auth.uid() = user_id);
create policy "Users can update own transactions"
  on transactions for update using (auth.uid() = user_id);

-- Index for common queries
create index transactions_user_booked_idx on transactions(user_id, booked_at desc);
create index transactions_user_category_idx on transactions(user_id, category, booked_at desc);

-- ─── Verdicts ───────────────────────────────────────────────────
create table if not exists verdicts (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  health_score int check (health_score between 0 and 100),
  severity text check (severity in ('ok', 'fair', 'poor')),
  headline_de text,
  headline_en text,
  narrative_de text[], -- array of paragraphs
  narrative_en text[],
  savings_rate numeric(5,4),
  category_verdicts jsonb, -- {category_id: {status, delta, annotation}}
  generated_at timestamptz default now(),
  sync_triggered boolean default false
);

alter table verdicts enable row level security;
create policy "Users can view own verdicts"
  on verdicts for select using (auth.uid() = user_id);

-- ─── Action Items ───────────────────────────────────────────────
create table if not exists action_items (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  verdict_id uuid references verdicts(id) on delete cascade,
  priority text check (priority in ('critical', 'high', 'recommended')),
  difficulty text check (difficulty in ('easy', 'moderate', 'harder')),
  monthly_impact numeric(10,2) default 0,
  title_de text not null,
  title_en text not null,
  why_de text,
  why_en text,
  steps_de text[],
  steps_en text[],
  completed_at timestamptz,
  snoozed_until date,
  created_at timestamptz default now()
);

alter table action_items enable row level security;
create policy "Users can manage own actions"
  on action_items for all using (auth.uid() = user_id);

-- ─── Category Limits (user-set) ─────────────────────────────────
create table if not exists category_limits (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  category text not null,
  monthly_limit numeric(10,2) not null,
  unique (user_id, category)
);

alter table category_limits enable row level security;
create policy "Users can manage own limits"
  on category_limits for all using (auth.uid() = user_id);

-- ─── Notifications ──────────────────────────────────────────────
create table if not exists notification_prefs (
  user_id uuid references profiles(id) on delete cascade primary key,
  weekly_digest boolean default true,
  verdict_update boolean default false,
  category_alert boolean default false,
  unusual_spend boolean default true,
  goal_milestone boolean default false,
  low_balance boolean default false,
  low_balance_threshold numeric(10,2) default 100
);

alter table notification_prefs enable row level security;
create policy "Users can manage own notification prefs"
  on notification_prefs for all using (auth.uid() = user_id);

-- ─── Audit Log ──────────────────────────────────────────────────
create table if not exists audit_log (
  id bigserial primary key,
  user_id uuid not null,
  action text not null,
  resource text,
  resource_id uuid,
  ip_address inet,
  created_at timestamptz default now()
);

alter table audit_log enable row level security;
-- Audit log is write-only for users; read access only for admins
create policy "Users can insert audit entries"
  on audit_log for insert with check (auth.uid() = user_id);

-- ─── Function: update profiles.updated_at automatically ─────────
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger profiles_updated_at
  before update on profiles
  for each row execute function update_updated_at();
