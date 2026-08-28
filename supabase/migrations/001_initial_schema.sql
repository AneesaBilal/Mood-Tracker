-- MOODLY Supabase Schema Migration
create table if not exists moodly_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null unique,
  full_name text not null,
  avatar_url text,
  timezone text default 'UTC',
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

create table if not exists moodly_emotions (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  emoji text not null,
  category text not null,
  created_at timestamptz default now() not null
);

create table if not exists moodly_contexts (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  created_at timestamptz default now() not null
);

create table if not exists moodly_activities (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  created_at timestamptz default now() not null
);

create table if not exists moodly_checkins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  mood text not null,
  mood_score integer check (mood_score >= 1 and mood_score <= 10) not null,
  note text,
  checkin_date date default current_date not null,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

create table if not exists moodly_checkin_emotions (
  id uuid primary key default gen_random_uuid(),
  checkin_id uuid references moodly_checkins(id) on delete cascade not null,
  emotion_id uuid references moodly_emotions(id) on delete cascade not null,
  unique(checkin_id, emotion_id)
);

create table if not exists moodly_checkin_contexts (
  id uuid primary key default gen_random_uuid(),
  checkin_id uuid references moodly_checkins(id) on delete cascade not null,
  context_id uuid references moodly_contexts(id) on delete cascade not null,
  unique(checkin_id, context_id)
);

create table if not exists moodly_checkin_activities (
  id uuid primary key default gen_random_uuid(),
  checkin_id uuid references moodly_checkins(id) on delete cascade not null,
  activity_id uuid references moodly_activities(id) on delete cascade not null,
  unique(checkin_id, activity_id)
);

create table if not exists moodly_journal_tags (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  unique(user_id, name)
);

create table if not exists moodly_journal_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  content text not null,
  mood text,
  checkin_id uuid references moodly_checkins(id) on delete set null,
  entry_date date default current_date not null,
  is_favorite boolean default false not null,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

create table if not exists moodly_journal_entry_tags (
  id uuid primary key default gen_random_uuid(),
  journal_entry_id uuid references moodly_journal_entries(id) on delete cascade not null,
  tag_id uuid references moodly_journal_tags(id) on delete cascade not null,
  unique(journal_entry_id, tag_id)
);

create table if not exists moodly_goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  description text,
  target_value integer default 1 not null,
  current_value integer default 0 not null,
  frequency text default 'daily' not null,
  start_date date default current_date not null,
  end_date date,
  status text default 'active' not null,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

create table if not exists moodly_reminders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  reminder_type text default 'daily' not null,
  reminder_time time default '20:00:00' not null,
  frequency text default 'daily' not null,
  enabled boolean default true not null,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

create table if not exists moodly_weekly_reflections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  week_start date not null,
  week_end date not null,
  average_mood numeric(3,2),
  what_went_well text,
  what_was_difficult text,
  next_week_focus text,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

create table if not exists moodly_user_preferences (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null unique,
  theme text default 'system' not null,
  week_start_day text default 'monday' not null,
  time_format text default '12h' not null,
  default_mood_scale integer default 10 not null,
  timezone text default 'UTC' not null,
  updated_at timestamptz default now() not null
);

-- RLS Enablement & Policies
alter table moodly_profiles enable row level security;
alter table moodly_emotions enable row level security;
alter table moodly_contexts enable row level security;
alter table moodly_activities enable row level security;
alter table moodly_checkins enable row level security;
alter table moodly_checkin_emotions enable row level security;
alter table moodly_checkin_contexts enable row level security;
alter table moodly_checkin_activities enable row level security;
alter table moodly_journal_tags enable row level security;
alter table moodly_journal_entries enable row level security;
alter table moodly_journal_entry_tags enable row level security;
alter table moodly_goals enable row level security;
alter table moodly_reminders enable row level security;
alter table moodly_weekly_reflections enable row level security;
alter table moodly_user_preferences enable row level security;

create policy "Emotions are viewable by authenticated users" on moodly_emotions for select to authenticated using (true);
create policy "Contexts are viewable by authenticated users" on moodly_contexts for select to authenticated using (true);
create policy "Activities are viewable by authenticated users" on moodly_activities for select to authenticated using (true);
create policy "Profiles user access" on moodly_profiles for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Checkins user access" on moodly_checkins for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Checkin emotions user access" on moodly_checkin_emotions for all to authenticated using (exists (select 1 from moodly_checkins c where c.id = checkin_id and c.user_id = auth.uid())) with check (exists (select 1 from moodly_checkins c where c.id = checkin_id and c.user_id = auth.uid()));
create policy "Checkin contexts user access" on moodly_checkin_contexts for all to authenticated using (exists (select 1 from moodly_checkins c where c.id = checkin_id and c.user_id = auth.uid())) with check (exists (select 1 from moodly_checkins c where c.id = checkin_id and c.user_id = auth.uid()));
create policy "Checkin activities user access" on moodly_checkin_activities for all to authenticated using (exists (select 1 from moodly_checkins c where c.id = checkin_id and c.user_id = auth.uid())) with check (exists (select 1 from moodly_checkins c where c.id = checkin_id and c.user_id = auth.uid()));
create policy "Journal tags user access" on moodly_journal_tags for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Journal entries user access" on moodly_journal_entries for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Journal entry tags user access" on moodly_journal_entry_tags for all to authenticated using (exists (select 1 from moodly_journal_entries j where j.id = journal_entry_id and j.user_id = auth.uid())) with check (exists (select 1 from moodly_journal_entries j where j.id = journal_entry_id and j.user_id = auth.uid()));
create policy "Goals user access" on moodly_goals for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Reminders user access" on moodly_reminders for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Weekly reflections user access" on moodly_weekly_reflections for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "User preferences user access" on moodly_user_preferences for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
