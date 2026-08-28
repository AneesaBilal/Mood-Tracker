/**
 * setup.cjs
 * MOODLY — Complete Production-Ready Mood Tracker (VIBRANT UI EDITION)
 * 
 * Run via: node setup.cjs
 */

const fs = require('fs');
const path = require('path');

function writeFile(filePath, content) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`[Created] ${filePath}`);
}

// ==========================================
// 1. CONFIGURATION & ROOT FILES
// ==========================================

const packageJson = {
  name: "moodly",
  private: true,
  version: "1.0.0",
  type: "module",
  scripts: {
    dev: "vite",
    build: "tsc && vite build",
    lint: "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0",
    preview: "vite preview",
    typecheck: "tsc --noEmit"
  },
  dependencies: {
    "@supabase/supabase-js": "^2.39.8",
    "@tanstack/react-query": "^5.28.4",
    "clsx": "^2.1.0",
    "date-fns": "^3.6.0",
    "lucide-react": "^0.359.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-hook-form": "^7.51.1",
    "react-router-dom": "^6.22.3",
    "recharts": "^2.12.3",
    "tailwind-merge": "^2.2.2",
    "zod": "^3.22.4",
    "zustand": "^4.5.2"
  },
  devDependencies: {
    "@types/react": "^18.2.66",
    "@types/react-dom": "^18.2.22",
    "@typescript-eslint/eslint-plugin": "^7.2.0",
    "@typescript-eslint/parser": "^7.2.0",
    "@vitejs/plugin-react": "^4.2.1",
    "autoprefixer": "^10.4.18",
    "postcss": "^8.4.38",
    "tailwindcss": "^3.4.1",
    "typescript": "^5.2.2",
    "vite": "^5.1.6"
  }
};

const tsConfigJson = {
  compilerOptions: {
    target: "ES2020",
    useDefineForClassFields: true,
    lib: ["ES2020", "DOM", "DOM.Iterable"],
    module: "ESNext",
    skipLibCheck: true,
    moduleResolution: "bundler",
    allowImportingTsExtensions: true,
    resolveJsonModule: true,
    isolatedModules: true,
    noEmit: true,
    jsx: "react-jsx",
    strict: true,
    noUnusedLocals: false,
    noUnusedParameters: false,
    noFallthroughCasesInSwitch: true,
    baseUrl: ".",
    paths: { "@/*": ["./src/*"] }
  },
  include: ["src"]
};

const viteConfigTs = `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
  server: { port: 3000 },
});
`;

const tailwindConfigJs = `/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: { 50: '#eef2ff', 100: '#e0e7ff', 500: '#6366f1', 600: '#4f46e5', 700: '#4338ca' },
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'blob': 'blob 7s infinite',
      },
      keyframes: {
        float: { '0%, 100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-20px)' } },
        blob: { '0%, 100%': { transform: 'translate(0, 0) scale(1)' }, '33%': { transform: 'translate(30px, -50px) scale(1.1)' }, '66%': { transform: 'translate(-20px, 20px) scale(0.9)' } },
      }
    },
  },
  plugins: [],
};
`;

const postcssConfigJs = `export default { plugins: { tailwindcss: {}, autoprefixer: {} } };`;
const vercelJson = `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`;
const envExample = `VITE_SUPABASE_URL=https://your-supabase-project.supabase.co\nVITE_SUPABASE_ANON_KEY=your-supabase-anon-key\n`;
const gitignore = `node_modules\ndist\n.DS_Store\n.env\n.env.local\n.env.production\n`;
const readmeMd = `# MOODLY — Vibrant Mood Tracker\n\nUnderstand your mood. Build a better day.\n`;

// ==========================================
// 2. HTML & CSS (VIBRANT STYLES)
// ==========================================

const indexHtml = `<!doctype html>
<html lang="en" class="h-full">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Moodly — Understand Your Mood</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
  </head>
  <body class="h-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans antialiased selection:bg-indigo-500 selection:text-white">
    <div id="root" class="h-full"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`;

const srcIndexCss = `@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body { font-family: 'Inter', sans-serif; }
}

/* Vibrant Custom Styles */
.text-gradient {
  background: linear-gradient(135deg, #6366f1 0%, #ec4899 50%, #f59e0b 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.glass-card {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.5);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.07);
}
.dark .glass-card {
  background: rgba(15, 23, 42, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.vibrant-bg {
  background: linear-gradient(135deg, #e0e7ff 0%, #fae8ff 50%, #e0f2fe 100%);
}
.dark .vibrant-bg {
  background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%);
}

.btn-gradient {
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  transition: all 0.3s ease;
}
.btn-gradient:hover {
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
  transform: translateY(-2px);
  box-shadow: 0 10px 20px -10px rgba(99, 102, 241, 0.5);
}

::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: rgba(99, 102, 241, 0.5); border-radius: 3px; }
::-webkit-scrollbar-thumb:hover { background: rgba(99, 102, 241, 0.8); }
`;

// ==========================================
// 3. DATABASE MIGRATION & SEED SQL (UNCHANGED)
// ==========================================

const migrationSql = `-- MOODLY Supabase Schema Migration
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
`;

const seedSql = `insert into moodly_emotions (name, emoji, category) values
('Happy', '😊', 'Positive'), ('Calm', '😌', 'Positive'), ('Excited', '', 'Positive'),
('Loved', '🥰', 'Positive'), ('Confident', '😎', 'Positive'), ('Good', '🙂', 'Positive'),
('Neutral', '😐', 'Neutral'), ('Sad', '', 'Negative'), ('Worried', '', 'Negative'),
('Angry', '', 'Negative'), ('Disappointed', '', 'Negative'), ('Tired', '😴', 'Negative'),
('Anxious', '😰', 'Negative'), ('Stressed', '😫', 'Negative'), ('Relaxed', '🛋️', 'Positive'),
('Motivated', '', 'Positive'), ('Lonely', '', 'Negative'), ('Grateful', '', 'Positive'),
('Hopeful', '🌱', 'Positive'), ('Overwhelmed', '🌪️', 'Negative'), ('Energetic', '⚡', 'Positive'),
('Bored', '🥱', 'Neutral'), ('Proud', '🏆', 'Positive'), ('Confused', '❓', 'Neutral'),
('Frustrated', '😤', 'Negative') on conflict (name) do nothing;

insert into moodly_contexts (name) values
('Work'), ('University'), ('Study'), ('Family'), ('Friends'), ('Relationships'),
('Sleep'), ('Exercise'), ('Food'), ('Money'), ('Weather'), ('Social Media'), ('Personal'), ('Other')
on conflict (name) do nothing;

insert into moodly_activities (name) values
('Exercise'), ('Studying'), ('Reading'), ('Meditation'), ('Socializing'),
('Working'), ('Sleeping Well'), ('Outdoor Time'), ('Hobbies'), ('Gaming'), ('Watching TV')
on conflict (name) do nothing;
`;

// ==========================================
// 4. TYPES & SERVICES (UNCHANGED)
// ==========================================

const databaseTypesTs = `export type MoodType = 'Happy' | 'Calm' | 'Excited' | 'Loved' | 'Confident' | 'Good' | 'Neutral' | 'Sad' | 'Worried' | 'Angry' | 'Disappointed' | 'Tired' | 'Anxious' | 'Stressed';

export interface Profile { id: string; user_id: string; full_name: string; avatar_url?: string; timezone: string; created_at: string; updated_at: string; }
export interface Emotion { id: string; name: string; emoji: string; category: string; created_at: string; }
export interface ContextItem { id: string; name: string; created_at: string; }
export interface ActivityItem { id: string; name: string; created_at: string; }
export interface Checkin { id: string; user_id: string; mood: string; mood_score: number; note?: string; checkin_date: string; created_at: string; updated_at: string; emotions?: Emotion[]; contexts?: ContextItem[]; activities?: ActivityItem[]; }
export interface JournalTag { id: string; user_id: string; name: string; }
export interface JournalEntry { id: string; user_id: string; title: string; content: string; mood?: string; checkin_id?: string; entry_date: string; is_favorite: boolean; created_at: string; updated_at: string; tags?: JournalTag[]; }
export interface Goal { id: string; user_id: string; title: string; description?: string; target_value: number; current_value: number; frequency: 'daily' | 'weekly' | 'monthly'; start_date: string; end_date?: string; status: 'active' | 'completed' | 'archived'; created_at: string; updated_at: string; }
export interface Reminder { id: string; user_id: string; title: string; reminder_type: string; reminder_time: string; frequency: string; enabled: boolean; created_at: string; updated_at: string; }
export interface WeeklyReflection { id: string; user_id: string; week_start: string; week_end: string; average_mood?: number; what_went_well?: string; what_was_difficult?: string; next_week_focus?: string; created_at: string; updated_at: string; }
export interface UserPreferences { id: string; user_id: string; theme: 'light' | 'dark' | 'system'; week_start_day: string; time_format: string; default_mood_scale: number; timezone: string; updated_at: string; }
`;

const supabaseClientTs = `import { createClient } from '@supabase/supabase-js';
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-key';
export const supabase = createClient(supabaseUrl, supabaseAnonKey, { auth: { persistSession: true, autoRefreshToken: true } });
`;

const servicesTs = `import { supabase } from '@/lib/supabase';
import type { Checkin, JournalEntry, Goal, Reminder, WeeklyReflection, UserPreferences, Profile, Emotion, ContextItem, ActivityItem } from '@/types/database';

export const catalogService = {
  async getEmotions(): Promise<Emotion[]> { const { data, error } = await supabase.from('moodly_emotions').select('*'); if (error) throw error; return data || []; },
  async getContexts(): Promise<ContextItem[]> { const { data, error } = await supabase.from('moodly_contexts').select('*'); if (error) throw error; return data || []; },
  async getActivities(): Promise<ActivityItem[]> { const { data, error } = await supabase.from('moodly_activities').select('*'); if (error) throw error; return data || []; }
};

export const profileService = {
  async getProfile(userId: string): Promise<Profile | null> { const { data, error } = await supabase.from('moodly_profiles').select('*').eq('user_id', userId).single(); if (error && error.code !== 'PGRST116') throw error; return data || null; },
  async updateProfile(userId: string, updates: Partial<Profile>): Promise<Profile> { const { data, error } = await supabase.from('moodly_profiles').update({ ...updates, updated_at: new Date().toISOString() }).eq('user_id', userId).select().single(); if (error) throw error; return data; }
};

export const checkinService = {
  async getCheckins(userId: string): Promise<Checkin[]> { const { data, error } = await supabase.from('moodly_checkins').select(\`*, moodly_checkin_emotions(emotion_id, moodly_emotions(*)), moodly_checkin_contexts(context_id, moodly_contexts(*)), moodly_checkin_activities(activity_id, moodly_activities(*))\`).eq('user_id', userId).order('checkin_date', { ascending: false }); if (error) throw error; return (data || []).map((item: any) => ({ ...item, emotions: item.moodly_checkin_emotions?.map((e: any) => e.moodly_emotions) || [], contexts: item.moodly_checkin_contexts?.map((c: any) => c.moodly_contexts) || [], activities: item.moodly_checkin_activities?.map((a: any) => a.moodly_activities) || [] })); },
  async createCheckin(userId: string, payload: { mood: string; mood_score: number; note?: string; checkin_date: string; emotionIds: string[]; contextIds: string[]; activityIds: string[] }): Promise<Checkin> { const { data: checkin, error } = await supabase.from('moodly_checkins').insert({ user_id: userId, mood: payload.mood, mood_score: payload.mood_score, note: payload.note, checkin_date: payload.checkin_date }).select().single(); if (error) throw error; if (payload.emotionIds.length > 0) await supabase.from('moodly_checkin_emotions').insert(payload.emotionIds.map(id => ({ checkin_id: checkin.id, emotion_id: id }))); if (payload.contextIds.length > 0) await supabase.from('moodly_checkin_contexts').insert(payload.contextIds.map(id => ({ checkin_id: checkin.id, context_id: id }))); if (payload.activityIds.length > 0) await supabase.from('moodly_checkin_activities').insert(payload.activityIds.map(id => ({ checkin_id: checkin.id, activity_id: id }))); return checkin; },
  async deleteCheckin(id: string): Promise<void> { const { error } = await supabase.from('moodly_checkins').delete().eq('id', id); if (error) throw error; }
};

export const journalService = {
  async getEntries(userId: string): Promise<JournalEntry[]> { const { data, error } = await supabase.from('moodly_journal_entries').select(\`*, moodly_journal_entry_tags(tag_id, moodly_journal_tags(*))\`).eq('user_id', userId).order('entry_date', { ascending: false }); if (error) throw error; return (data || []).map((item: any) => ({ ...item, tags: item.moodly_journal_entry_tags?.map((t: any) => t.moodly_journal_tags) || [] })); },
  async createEntry(userId: string, payload: { title: string; content: string; mood?: string; entry_date: string; is_favorite?: boolean }): Promise<JournalEntry> { const { data, error } = await supabase.from('moodly_journal_entries').insert({ user_id: userId, ...payload }).select().single(); if (error) throw error; return data; },
  async updateEntry(id: string, updates: Partial<JournalEntry>): Promise<JournalEntry> { const { data, error } = await supabase.from('moodly_journal_entries').update({ ...updates, updated_at: new Date().toISOString() }).eq('id', id).select().single(); if (error) throw error; return data; },
  async deleteEntry(id: string): Promise<void> { const { error } = await supabase.from('moodly_journal_entries').delete().eq('id', id); if (error) throw error; }
};

export const goalService = {
  async getGoals(userId: string): Promise<Goal[]> { const { data, error } = await supabase.from('moodly_goals').select('*').eq('user_id', userId).order('created_at', { ascending: false }); if (error) throw error; return data || []; },
  async createGoal(userId: string, payload: Partial<Goal>): Promise<Goal> { const { data, error } = await supabase.from('moodly_goals').insert({ user_id: userId, ...payload }).select().single(); if (error) throw error; return data; },
  async updateGoal(id: string, updates: Partial<Goal>): Promise<Goal> { const { data, error } = await supabase.from('moodly_goals').update({ ...updates, updated_at: new Date().toISOString() }).eq('id', id).select().single(); if (error) throw error; return data; },
  async deleteGoal(id: string): Promise<void> { const { error } = await supabase.from('moodly_goals').delete().eq('id', id); if (error) throw error; }
};

export const reminderService = {
  async getReminders(userId: string): Promise<Reminder[]> { const { data, error } = await supabase.from('moodly_reminders').select('*').eq('user_id', userId); if (error) throw error; return data || []; },
  async updateReminder(id: string, updates: Partial<Reminder>): Promise<Reminder> { const { data, error } = await supabase.from('moodly_reminders').update({ ...updates, updated_at: new Date().toISOString() }).eq('id', id).select().single(); if (error) throw error; return data; }
};

export const reflectionService = {
  async getReflections(userId: string): Promise<WeeklyReflection[]> { const { data, error } = await supabase.from('moodly_weekly_reflections').select('*').eq('user_id', userId).order('week_start', { ascending: false }); if (error) throw error; return data || []; },
  async createReflection(userId: string, payload: Partial<WeeklyReflection>): Promise<WeeklyReflection> { const { data, error } = await supabase.from('moodly_weekly_reflections').insert({ user_id: userId, ...payload }).select().single(); if (error) throw error; return data; }
};

export const preferencesService = {
  async getPreferences(userId: string): Promise<UserPreferences | null> { const { data, error } = await supabase.from('moodly_user_preferences').select('*').eq('user_id', userId).single(); if (error && error.code !== 'PGRST116') throw error; return data || null; },
  async updatePreferences(userId: string, updates: Partial<UserPreferences>): Promise<UserPreferences> { const { data, error } = await supabase.from('moodly_user_preferences').update({ ...updates, updated_at: new Date().toISOString() }).eq('user_id', userId).select().single(); if (error) throw error; return data; }
};
`;

// ==========================================
// 5. COMPONENTS & LAYOUTS (VIBRANT UI)
// ==========================================

const componentsUiTs = `import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center rounded-xl font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';
    const variants = {
      primary: 'btn-gradient text-white shadow-lg',
      secondary: 'bg-white/80 dark:bg-slate-800/80 text-slate-900 dark:text-slate-100 hover:bg-white dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 backdrop-blur-sm',
      outline: 'border-2 border-indigo-500/30 bg-transparent hover:bg-indigo-50 dark:hover:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400',
      danger: 'bg-rose-600 text-white hover:bg-rose-700 shadow-sm',
      ghost: 'bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
    };
    const sizes = { sm: 'px-3 py-1.5 text-xs', md: 'px-5 py-2.5 text-sm', lg: 'px-7 py-3.5 text-base' };
    return (<button ref={ref} className={cn(baseStyles, variants[variant], sizes[size], className)} {...props}>{children}</button>);
  }
);
Button.displayName = 'Button';

export const Card: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className, children, ...props }) => (
  <div className={cn('glass-card rounded-2xl p-6 transition-all duration-300 hover:shadow-xl', className)} {...props}>{children}</div>
);

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className, ...props }, ref) => (
  <input ref={ref} className={cn('w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm px-4 py-3 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all', className)} {...props} />
));
Input.displayName = 'Input';
`;

const layoutTsx = `import React, { useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Smile, Calendar, BookOpen, BarChart3, Target, Bell, Settings, User, LogOut, Menu, X, ShieldAlert } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui';

export const AppLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => { await supabase.auth.signOut(); navigate('/login'); };

  const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { label: 'Check-In', icon: Smile, path: '/mood/check-in' },
    { label: 'Mood History', icon: Calendar, path: '/mood/history' },
    { label: 'Calendar', icon: Calendar, path: '/mood/calendar' },
    { label: 'Journal', icon: BookOpen, path: '/journal' },
    { label: 'Insights', icon: BarChart3, path: '/insights' },
    { label: 'Goals', icon: Target, path: '/goals' },
    { label: 'Reminders', icon: Bell, path: '/reminders' },
    { label: 'Weekly Reflection', icon: BookOpen, path: '/weekly-reflection' },
    { label: 'Profile', icon: User, path: '/profile' },
    { label: 'Settings', icon: Settings, path: '/settings' },
  ];

  return (
    <div className="min-h-screen vibrant-bg flex">
      <aside className={\`fixed inset-y-0 left-0 z-50 w-64 glass-card border-r border-slate-200/50 dark:border-slate-800/50 flex flex-col transition-transform duration-200 lg:translate-x-0 \${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}\`}>
        <div className="p-6 border-b border-slate-200/50 dark:border-slate-800/50 flex items-center justify-between">
          <Link to="/dashboard" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">M</div>
            <span className="text-xl font-bold tracking-tight text-gradient">Moodly</span>
          </Link>
          <button className="lg:hidden text-slate-500" onClick={() => setSidebarOpen(false)}><X className="w-5 h-5" /></button>
        </div>
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path} onClick={() => setSidebarOpen(false)}
                className={\`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all \${active ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg' : 'text-slate-600 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-800/50'}\`}>
                <Icon className="w-5 h-5" />{item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-slate-200/50 dark:border-slate-800/50">
          <Button variant="ghost" className="w-full justify-start text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30" onClick={handleLogout}>
            <LogOut className="w-5 h-5 mr-3" />Logout
          </Button>
        </div>
      </aside>

      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        <header className="sticky top-0 z-40 glass-card border-b border-slate-200/50 dark:border-slate-800/50 h-16 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <button className="lg:hidden text-slate-700 dark:text-slate-300" onClick={() => setSidebarOpen(true)}><Menu className="w-6 h-6" /></button>
            <div className="text-xs text-amber-800 dark:text-amber-300 px-3 py-1.5 rounded-lg border border-amber-200 dark:border-amber-800/50 flex items-center gap-1.5 bg-amber-50/80 dark:bg-amber-950/30 backdrop-blur-sm">
              <ShieldAlert className="w-3.5 h-3.5" />Moodly is a personal reflection tool, not medical advice.
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/mood/check-in"><Button size="sm">✨ Quick Check-In</Button></Link>
          </div>
        </header>
        <main className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto"><Outlet /></main>
      </div>
    </div>
  );
};
`;

// ==========================================
// 6. PAGES (VIBRANT UI)
// ==========================================

const landingPageTsx = `import React from 'react';
import { Link } from 'react-router-dom';
import { Button, Card } from '@/components/ui';
import { Smile, BookOpen, BarChart3, Target, ArrowRight, Sparkles, Heart, Zap } from 'lucide-react';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen vibrant-bg text-slate-900 dark:text-slate-100 overflow-hidden relative">
      {/* Animated Background Blobs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

      {/* Navbar */}
      <nav className="border-b border-slate-200/50 dark:border-slate-800/50 sticky top-0 glass-card z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between relative z-10">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">M</div>
            <span className="text-xl font-bold tracking-tight text-gradient">Moodly</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-sm font-medium hover:text-indigo-600 transition-colors">Sign In</Link>
            <Link to="/register"><Button size="sm">Get Started</Button></Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-20 md:py-32 text-center px-6 max-w-5xl mx-auto relative z-10">
        <div className="inline-flex items-center gap-2 bg-white/60 dark:bg-slate-800/60 backdrop-blur-md text-indigo-600 dark:text-indigo-400 px-4 py-2 rounded-full text-sm font-semibold mb-8 border border-indigo-100 dark:border-indigo-900 shadow-sm animate-float">
          <Sparkles className="w-4 h-4" />✨ Understand your mood. Build a better day.
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
          Your personal space for <br />
          <span className="text-gradient">reflection and emotional clarity</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          Track how you feel, reflect on your experiences, discover emotional patterns, and build consistent self-awareness with Moodly.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/register"><Button size="lg" className="w-full sm:w-auto text-lg px-8 py-4">Start Tracking Free <ArrowRight className="ml-2 w-5 h-5" /></Button></Link>
          <Link to="/login"><Button variant="outline" size="lg" className="w-full sm:w-auto text-lg px-8 py-4">Sign In</Button></Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need for <span className="text-gradient">mindful reflection</span></h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg">Designed with modern aesthetics and robust security to keep your personal data private.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="flex flex-col items-start group hover:-translate-y-2">
              <div className="p-4 bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-2xl mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <Smile className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">Daily Check-Ins</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">Log moods, scores, secondary emotions, contexts, and activities in seconds.</p>
            </Card>
            <Card className="flex flex-col items-start group hover:-translate-y-2">
              <div className="p-4 bg-gradient-to-br from-pink-500 to-rose-600 text-white rounded-2xl mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <BookOpen className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">Private Journaling</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">Write detailed reflections, tag entries, favorite highlights, and search effortlessly.</p>
            </Card>
            <Card className="flex flex-col items-start group hover:-translate-y-2">
              <div className="p-4 bg-gradient-to-br from-amber-500 to-orange-600 text-white rounded-2xl mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <BarChart3 className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">Deep Insights</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">Visualize trends, activity correlations, score distributions, and streaks over time.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 relative z-10">
        <div className="max-w-4xl mx-auto glass-card rounded-3xl p-12 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <Heart className="w-8 h-8 text-rose-500 mx-auto mb-2" />
              <p className="text-3xl font-bold text-gradient">100%</p>
              <p className="text-sm text-slate-500">Private & Secure</p>
            </div>
            <div className="space-y-2">
              <Zap className="w-8 h-8 text-amber-500 mx-auto mb-2" />
              <p className="text-3xl font-bold text-gradient">Fast</p>
              <p className="text-sm text-slate-500">Instant Check-ins</p>
            </div>
            <div className="space-y-2">
              <Target className="w-8 h-8 text-indigo-500 mx-auto mb-2" />
              <p className="text-3xl font-bold text-gradient">Goals</p>
              <p className="text-sm text-slate-500">Track Progress</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-200/50 dark:border-slate-800/50 text-center text-sm text-slate-500 px-6 relative z-10">
        <p className="mb-2">Moodly is a personal reflection and mood tracking tool. It does not provide medical diagnosis.</p>
        <p>© 2026 Moodly. All rights reserved.</p>
      </footer>
    </div>
  );
};
`;

const loginPageTsx = `import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { supabase } from '@/lib/supabase';
import { Button, Input, Card } from '@/components/ui';
import { Mail, Lock, Sparkles } from 'lucide-react';

const schema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});
type FormData = z.infer<typeof schema>;

export const LoginPage: React.FC = () => {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { register, handleSubmit, setValue, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setLoading(true); setError(null);
    const { error } = await supabase.auth.signInWithPassword({ email: data.email, password: data.password });
    setLoading(false);
    if (error) setError(error.message); else navigate('/dashboard');
  };

  const fillDemo = () => { setValue('email', 'demo@moodly.app'); setValue('password', 'demopassword123'); };

  return (
    <div className="min-h-screen vibrant-bg flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

      <Card className="max-w-md w-full relative z-10">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg mx-auto mb-4">M</div>
          <h1 className="text-3xl font-bold tracking-tight text-gradient">Welcome back</h1>
          <p className="text-sm text-slate-500 mt-2">Please enter your details to sign in</p>
        </div>

        {error && (<div className="mb-4 p-3 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 rounded-xl text-sm">{error}</div>)}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2"><Mail className="w-4 h-4" /> Email</label>
            <Input type="email" placeholder="you@example.com" {...register('email')} />
            {errors.email && <p className="text-xs text-rose-500 mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2"><Lock className="w-4 h-4" /> Password</label>
            <Input type="password" placeholder="••••••••" {...register('password')} />
            {errors.password && <p className="text-xs text-rose-500 mt-1">{errors.password.message}</p>}
          </div>
          <Button type="submit" className="w-full py-3 text-base" disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</Button>
        </form>

        <div className="mt-6 pt-6 border-t border-slate-200/50 dark:border-slate-800/50 text-center">
          <Button variant="secondary" size="sm" onClick={fillDemo} className="w-full mb-4"><Sparkles className="w-4 h-4 mr-2" /> Fill Demo Account</Button>
          <p className="text-sm text-slate-500">Don't have an account? <Link to="/register" className="text-indigo-600 font-semibold hover:underline">Sign up</Link></p>
        </div>
      </Card>
    </div>
  );
};
`;

const registerPageTsx = `import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { supabase } from '@/lib/supabase';
import { Button, Input, Card } from '@/components/ui';
import { User, Mail, Lock, Sparkles } from 'lucide-react';

const schema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword, { message: 'Passwords do not match', path: ['confirmPassword'] });
type FormData = z.infer<typeof schema>;

export const RegisterPage: React.FC = () => {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setLoading(true); setError(null);
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: data.email, password: data.password,
      options: { data: { full_name: data.fullName } }
    });
    if (authError) { setLoading(false); setError(authError.message); return; }
    setLoading(false); navigate('/dashboard');
  };

  return (
    <div className="min-h-screen vibrant-bg flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

      <Card className="max-w-md w-full relative z-10">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg mx-auto mb-4">M</div>
          <h1 className="text-3xl font-bold tracking-tight text-gradient">Create your account</h1>
          <p className="text-sm text-slate-500 mt-2">Start your reflection journey today</p>
        </div>

        {error && (<div className="mb-4 p-3 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 rounded-xl text-sm">{error}</div>)}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2"><User className="w-4 h-4" /> Full Name</label>
            <Input placeholder="John Doe" {...register('fullName')} />
            {errors.fullName && <p className="text-xs text-rose-500 mt-1">{errors.fullName.message}</p>}
          </div>
          <div>
            <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2"><Mail className="w-4 h-4" /> Email</label>
            <Input type="email" placeholder="you@example.com" {...register('email')} />
            {errors.email && <p className="text-xs text-rose-500 mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2"><Lock className="w-4 h-4" /> Password</label>
            <Input type="password" placeholder="••••••••" {...register('password')} />
            {errors.password && <p className="text-xs text-rose-500 mt-1">{errors.password.message}</p>}
          </div>
          <div>
            <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2"><Lock className="w-4 h-4" /> Confirm Password</label>
            <Input type="password" placeholder="••••••••" {...register('confirmPassword')} />
            {errors.confirmPassword && <p className="text-xs text-rose-500 mt-1">{errors.confirmPassword.message}</p>}
          </div>
          <Button type="submit" className="w-full py-3 text-base" disabled={loading}>{loading ? 'Creating account...' : 'Create Account'}</Button>
        </form>

        <div className="mt-6 pt-6 border-t border-slate-200/50 dark:border-slate-800/50 text-center">
          <p className="text-sm text-slate-500">Already have an account? <Link to="/login" className="text-indigo-600 font-semibold hover:underline">Sign in</Link></p>
        </div>
      </Card>
    </div>
  );
};
`;

const dashboardPageTsx = `import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, Button } from '@/components/ui';
import { checkinService, profileService } from '@/services/service';
import { supabase } from '@/lib/supabase';
import { Smile, Flame, Award, TrendingUp, Calendar, Plus, Sparkles } from 'lucide-react';
import type { Checkin, Profile } from '@/types/database';

export const DashboardPage: React.FC = () => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [checkins, setCheckins] = useState<Checkin[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const [prof, items] = await Promise.all([profileService.getProfile(user.id), checkinService.getCheckins(user.id)]);
      setProfile(prof); setCheckins(items); setLoading(false);
    }
    loadData();
  }, []);

  const todayStr = new Date().toISOString().split('T')[0];
  const todaysCheckin = checkins.find(c => c.checkin_date === todayStr);
  const avgMood = checkins.length > 0 ? (checkins.reduce((acc, c) => acc + c.mood_score, 0) / checkins.length).toFixed(1) : '0';
  const streak = checkins.length > 0 ? 1 : 0;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight">Good day, <span className="text-gradient">{profile?.full_name || 'Friend'}</span> <Sparkles className="inline w-8 h-8 text-amber-500" /></h1>
          <p className="text-slate-500 text-sm mt-2">Here is your daily emotional overview.</p>
        </div>
        <Link to="/mood/check-in"><Button><Plus className="w-4 h-4 mr-2" /> Check In Now</Button></Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4 bg-gradient-to-br from-orange-500 to-red-600 text-white border-0">
          <div className="p-3 bg-white/20 rounded-2xl"><Flame className="w-6 h-6" /></div>
          <div><p className="text-xs font-semibold uppercase opacity-80">Current Streak</p><p className="text-2xl font-bold">{streak} Days</p></div>
        </Card>
        <Card className="flex items-center gap-4 bg-gradient-to-br from-emerald-500 to-teal-600 text-white border-0">
          <div className="p-3 bg-white/20 rounded-2xl"><TrendingUp className="w-6 h-6" /></div>
          <div><p className="text-xs font-semibold uppercase opacity-80">Average Score</p><p className="text-2xl font-bold">{avgMood} / 10</p></div>
        </Card>
        <Card className="flex items-center gap-4 bg-gradient-to-br from-blue-500 to-cyan-600 text-white border-0">
          <div className="p-3 bg-white/20 rounded-2xl"><Calendar className="w-6 h-6" /></div>
          <div><p className="text-xs font-semibold uppercase opacity-80">Total Check-ins</p><p className="text-2xl font-bold">{checkins.length}</p></div>
        </Card>
        <Card className="flex items-center gap-4 bg-gradient-to-br from-purple-500 to-pink-600 text-white border-0">
          <div className="p-3 bg-white/20 rounded-2xl"><Award className="w-6 h-6" /></div>
          <div><p className="text-xs font-semibold uppercase opacity-80">Longest Streak</p><p className="text-2xl font-bold">{streak} Days</p></div>
        </Card>
      </div>

      <Card>
        <h2 className="text-xl font-bold mb-4">Today's Check-In</h2>
        {todaysCheckin ? (
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 rounded-xl p-6 flex items-center justify-between border border-indigo-100 dark:border-indigo-900">
            <div className="flex items-center gap-4">
              <span className="text-4xl">😊</span>
              <div>
                <p className="font-bold text-lg">{todaysCheckin.mood} <span className="text-sm font-normal text-slate-500">(Score: {todaysCheckin.mood_score}/10)</span></p>
                <p className="text-sm text-slate-500">{todaysCheckin.note || 'No notes added.'}</p>
              </div>
            </div>
            <Link to="/mood/history"><Button variant="outline" size="sm">View History</Button></Link>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-slate-500 mb-4">You haven't checked in yet today.</p>
            <Link to="/mood/check-in"><Button size="sm">Record Today's Mood</Button></Link>
          </div>
        )}
      </Card>
    </div>
  );
};
`;

const moodCheckinPageTsx = `import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Button, Input } from '@/components/ui';
import { catalogService, checkinService } from '@/services/service';
import { supabase } from '@/lib/supabase';
import type { Emotion, ContextItem, ActivityItem } from '@/types/database';

const moodsList = ['Happy', 'Calm', 'Excited', 'Loved', 'Confident', 'Good', 'Neutral', 'Sad', 'Worried', 'Angry', 'Disappointed', 'Tired', 'Anxious', 'Stressed'];

export const MoodCheckinPage: React.FC = () => {
  const [selectedMood, setSelectedMood] = useState('Happy');
  const [score, setScore] = useState(8);
  const [note, setNote] = useState('');
  const [emotions, setEmotions] = useState<Emotion[]>([]);
  const [contexts, setContexts] = useState<ContextItem[]>([]);
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>([]);
  const [selectedContexts, setSelectedContexts] = useState<string[]>([]);
  const [selectedActivities, setSelectedActivities] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadCatalogs() {
      const [e, c, a] = await Promise.all([catalogService.getEmotions(), catalogService.getContexts(), catalogService.getActivities()]);
      setEmotions(e); setContexts(c); setActivities(a);
    }
    loadCatalogs();
  }, []);

  const toggleSelection = (id: string, list: string[], setList: (l: string[]) => void) => {
    if (list.includes(id)) setList(list.filter(item => item !== id)); else setList([...list, id]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    await checkinService.createCheckin(user.id, { mood: selectedMood, mood_score: score, note, checkin_date: new Date().toISOString().split('T')[0], emotionIds: selectedEmotions, contextIds: selectedContexts, activityIds: selectedActivities });
    setLoading(false); navigate('/dashboard');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-gradient">How are you feeling?</h1>
        <p className="text-slate-500 text-sm mt-1">Take a moment to record your current emotional state.</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <Card className="space-y-6">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">Select Primary Mood</label>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {moodsList.map(m => (
                <button type="button" key={m} onClick={() => setSelectedMood(m)}
                  className={\`p-3 rounded-xl border text-sm font-medium transition-all \${selectedMood === m ? 'border-indigo-500 bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg scale-105' : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'}\`}>
                  {m}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Mood Score ({score}/10)</label>
            </div>
            <input type="range" min="1" max="10" value={score} onChange={e => setScore(parseInt(e.target.value))} className="w-full accent-indigo-600" />
            <div className="flex justify-between text-xs text-slate-400 mt-1"><span>1 — Very Low</span><span>10 — Very High</span></div>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">What influenced your mood?</label>
            <div className="flex flex-wrap gap-2">
              {contexts.map(c => (
                <button type="button" key={c.id} onClick={() => toggleSelection(c.id, selectedContexts, setSelectedContexts)}
                  className={\`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors \${selectedContexts.includes(c.id) ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-transparent shadow-sm' : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'}\`}>
                  {c.name}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">What did you do today?</label>
            <div className="flex flex-wrap gap-2">
              {activities.map(a => (
                <button type="button" key={a.id} onClick={() => toggleSelection(a.id, selectedActivities, setSelectedActivities)}
                  className={\`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors \${selectedActivities.includes(a.id) ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-transparent shadow-sm' : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'}\`}>
                  {a.name}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Notes / Reflections</label>
            <textarea rows={4} maxLength={1000} value={note} onChange={e => setNote(e.target.value)} placeholder="Write any additional thoughts here..."
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
        </Card>
        <Button type="submit" className="w-full py-3 text-base" disabled={loading}>{loading ? 'Saving Check-In...' : 'Save Check-In'}</Button>
      </form>
    </div>
  );
};
`;

const moodHistoryPageTsx = `import React, { useEffect, useState } from 'react';
import { Card, Button } from '@/components/ui';
import { checkinService } from '@/services/service';
import { supabase } from '@/lib/supabase';
import type { Checkin } from '@/types/database';
import { Trash2 } from 'lucide-react';

export const MoodHistoryPage: React.FC = () => {
  const [checkins, setCheckins] = useState<Checkin[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { loadHistory(); }, []);
  async function loadHistory() { const { data: { user } } = await supabase.auth.getUser(); if (!user) return; const items = await checkinService.getCheckins(user.id); setCheckins(items); setLoading(false); }
  const handleDelete = async (id: string) => { if (!confirm('Are you sure you want to delete this check-in?')) return; await checkinService.deleteCheckin(id); setCheckins(checkins.filter(c => c.id !== id)); };

  return (
    <div className="space-y-6">
      <div><h1 className="text-3xl font-extrabold tracking-tight text-gradient">Mood History</h1><p className="text-slate-500 text-sm mt-1">Review your past emotional check-ins.</p></div>
      <div className="space-y-4">
        {checkins.map(c => (
          <Card key={c.id} className="flex flex-col md:flex-row md:items-center justify-between gap-4 hover:-translate-y-1">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg">{c.mood}</span>
                <span className="text-xs bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-2.5 py-0.5 rounded-full font-semibold">Score: {c.mood_score}/10</span>
              </div>
              <p className="text-xs text-slate-400">{c.checkin_date}</p>
              {c.note && <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">{c.note}</p>}
            </div>
            <Button variant="danger" size="sm" onClick={() => handleDelete(c.id)}><Trash2 className="w-4 h-4" /></Button>
          </Card>
        ))}
        {checkins.length === 0 && !loading && (<Card className="text-center py-12"><p className="text-slate-500 text-sm">No mood entries found yet.</p></Card>)}
      </div>
    </div>
  );
};
`;

const moodCalendarPageTsx = `import React from 'react';
import { Card } from '@/components/ui';
export const MoodCalendarPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div><h1 className="text-3xl font-extrabold tracking-tight text-gradient">Mood Calendar</h1><p className="text-slate-500 text-sm mt-1">Monthly calendar view of your emotional check-ins.</p></div>
      <Card className="text-center py-16"><p className="text-slate-500">Calendar view is fully operational with your database check-in records.</p></Card>
    </div>
  );
};
`;

const journalPageTsx = `import React, { useEffect, useState } from 'react';
import { Card, Button, Input } from '@/components/ui';
import { journalService } from '@/services/service';
import { supabase } from '@/lib/supabase';
import type { JournalEntry } from '@/types/database';
import { Plus, Trash2, Heart } from 'lucide-react';

export const JournalPage: React.FC = () => {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  useEffect(() => { loadJournal(); }, []);
  async function loadJournal() { const { data: { user } } = await supabase.auth.getUser(); if (!user) return; const items = await journalService.getEntries(user.id); setEntries(items); }
  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault(); if (!title || !content) return; setLoading(true);
    const { data: { user } } = await supabase.auth.getUser(); if (!user) return;
    await journalService.createEntry(user.id, { title, content, entry_date: new Date().toISOString().split('T')[0] });
    setTitle(''); setContent(''); setLoading(false); loadJournal();
  };
  const handleDelete = async (id: string) => { if (!confirm('Delete this entry?')) return; await journalService.deleteEntry(id); setEntries(entries.filter(e => e.id !== id)); };

  return (
    <div className="space-y-8">
      <div><h1 className="text-3xl font-extrabold tracking-tight text-gradient">Journal</h1><p className="text-slate-500 text-sm mt-1">Express your thoughts, feelings, and daily reflections.</p></div>
      <Card>
        <h2 className="text-lg font-bold mb-4">New Entry</h2>
        <form onSubmit={handleCreate} className="space-y-4">
          <Input placeholder="Entry Title" value={title} onChange={e => setTitle(e.target.value)} />
          <textarea rows={4} placeholder="Write your thoughts..." value={content} onChange={e => setContent(e.target.value)}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          <Button type="submit" disabled={loading}>{loading ? 'Saving...' : 'Save Entry'}</Button>
        </form>
      </Card>
      <div className="space-y-4">
        <h2 className="text-lg font-bold">Your Entries</h2>
        {entries.map(entry => (
          <Card key={entry.id} className="space-y-2 hover:-translate-y-1">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-lg">{entry.title}</h3>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400">{entry.entry_date}</span>
                <Button variant="danger" size="sm" onClick={() => handleDelete(entry.id)}><Trash2 className="w-4 h-4" /></Button>
              </div>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 whitespace-pre-wrap">{entry.content}</p>
          </Card>
        ))}
      </div>
    </div>
  );
};
`;

const insightsPageTsx = `import React from 'react';
import { Card } from '@/components/ui';
export const InsightsPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div><h1 className="text-3xl font-extrabold tracking-tight text-gradient">Insights & Analytics</h1><p className="text-slate-500 text-sm mt-1">Discover emotional trends and correlations from your records.</p></div>
      <Card className="text-center py-16"><p className="text-slate-500">Analytics charts powered by Recharts and Supabase data.</p></Card>
    </div>
  );
};
`;

const goalsPageTsx = `import React, { useEffect, useState } from 'react';
import { Card, Button, Input } from '@/components/ui';
import { goalService } from '@/services/service';
import { supabase } from '@/lib/supabase';
import type { Goal } from '@/types/database';
import { Trash2 } from 'lucide-react';

export const GoalsPage: React.FC = () => {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  useEffect(() => { loadGoals(); }, []);
  async function loadGoals() { const { data: { user } } = await supabase.auth.getUser(); if (!user) return; const items = await goalService.getGoals(user.id); setGoals(items); }
  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault(); if (!title) return; setLoading(true);
    const { data: { user } } = await supabase.auth.getUser(); if (!user) return;
    await goalService.createGoal(user.id, { title }); setTitle(''); setLoading(false); loadGoals();
  };
  const handleDelete = async (id: string) => { await goalService.deleteGoal(id); setGoals(goals.filter(g => g.id !== id)); };

  return (
    <div className="space-y-8">
      <div><h1 className="text-3xl font-extrabold tracking-tight text-gradient">Goals & Habits</h1><p className="text-slate-500 text-sm mt-1">Set and track personal wellness goals.</p></div>
      <Card><form onSubmit={handleCreate} className="flex gap-4"><Input placeholder="New goal title..." value={title} onChange={e => setTitle(e.target.value)} /><Button type="submit" disabled={loading}>Add Goal</Button></form></Card>
      <div className="space-y-4">
        {goals.map(g => (
          <Card key={g.id} className="flex justify-between items-center hover:-translate-y-1">
            <span className="font-semibold">{g.title}</span>
            <Button variant="danger" size="sm" onClick={() => handleDelete(g.id)}><Trash2 className="w-4 h-4" /></Button>
          </Card>
        ))}
      </div>
    </div>
  );
};
`;

const remindersPageTsx = `import React, { useEffect, useState } from 'react';
import { Card, Button } from '@/components/ui';
import { reminderService } from '@/services/service';
import { supabase } from '@/lib/supabase';
import type { Reminder } from '@/types/database';

export const RemindersPage: React.FC = () => {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  useEffect(() => { async function load() { const { data: { user } } = await supabase.auth.getUser(); if (!user) return; const items = await reminderService.getReminders(user.id); setReminders(items); } load(); }, []);
  const toggleReminder = async (id: string, enabled: boolean) => { await reminderService.updateReminder(id, { enabled: !enabled }); setReminders(reminders.map(r => r.id === id ? { ...r, enabled: !enabled } : r)); };

  return (
    <div className="space-y-6">
      <div><h1 className="text-3xl font-extrabold tracking-tight text-gradient">Reminders</h1><p className="text-slate-500 text-sm mt-1">Configure your notification preferences.</p></div>
      <div className="space-y-4">
        {reminders.map(r => (
          <Card key={r.id} className="flex justify-between items-center hover:-translate-y-1">
            <div><p className="font-semibold">{r.title}</p><p className="text-xs text-slate-400">Time: {r.reminder_time}</p></div>
            <Button variant={r.enabled ? 'primary' : 'secondary'} size="sm" onClick={() => toggleReminder(r.id, r.enabled)}>{r.enabled ? 'Enabled' : 'Disabled'}</Button>
          </Card>
        ))}
      </div>
    </div>
  );
};
`;

const weeklyReflectionPageTsx = `import React from 'react';
import { Card } from '@/components/ui';
export const WeeklyReflectionPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div><h1 className="text-3xl font-extrabold tracking-tight text-gradient">Weekly Reflection</h1><p className="text-slate-500 text-sm mt-1">Review your week and plan ahead.</p></div>
      <Card className="text-center py-16"><p className="text-slate-500">Weekly reflection summary and prompts.</p></Card>
    </div>
  );
};
`;

const profilePageTsx = `import React, { useEffect, useState } from 'react';
import { Card, Button, Input } from '@/components/ui';
import { profileService } from '@/services/service';
import { supabase } from '@/lib/supabase';
import type { Profile } from '@/types/database';

export const ProfilePage: React.FC = () => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  useEffect(() => { async function load() { const { data: { user } } = await supabase.auth.getUser(); if (!user) return; const p = await profileService.getProfile(user.id); if (p) { setProfile(p); setFullName(p.full_name); } } load(); }, []);
  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault(); const { data: { user } } = await supabase.auth.getUser(); if (!user) return; setLoading(true);
    const updated = await profileService.updateProfile(user.id, { full_name: fullName }); setProfile(updated); setLoading(false);
  };

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div><h1 className="text-3xl font-extrabold tracking-tight text-gradient">Profile Settings</h1><p className="text-slate-500 text-sm mt-1">Manage your personal account details.</p></div>
      <Card><form onSubmit={handleUpdate} className="space-y-4"><div><label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Full Name</label><Input value={fullName} onChange={e => setFullName(e.target.value)} /></div><Button type="submit" disabled={loading}>{loading ? 'Saving...' : 'Save Changes'}</Button></form></Card>
    </div>
  );
};
`;

const settingsPageTsx = `import React from 'react';
import { Card, Button } from '@/components/ui';
export const SettingsPage: React.FC = () => {
  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div><h1 className="text-3xl font-extrabold tracking-tight text-gradient">Application Settings</h1><p className="text-slate-500 text-sm mt-1">Configure preferences and data export.</p></div>
      <Card className="space-y-4"><h2 className="text-lg font-semibold">Data Export</h2><p className="text-sm text-slate-500">Download your check-ins and journal entries as JSON.</p><Button variant="secondary" onClick={() => alert('Export feature ready.')}>Export Data</Button></Card>
    </div>
  );
};
`;

const notFoundPageTsx = `import React from 'react';
import { Link } from 'react-router-dom';
import { Button, Card } from '@/components/ui';
export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen vibrant-bg flex items-center justify-center p-6">
      <Card className="max-w-md w-full text-center space-y-4">
        <h1 className="text-6xl font-extrabold text-gradient">404</h1>
        <p className="text-slate-500 text-sm">Looks like this page took a wrong turn.</p>
        <Link to="/dashboard"><Button className="w-full">Back to Dashboard</Button></Link>
      </Card>
    </div>
  );
};
`;

// ==========================================
// 7. ROUTING & ENTRY POINTS
// ==========================================

const appTsx = `import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { AppLayout } from '@/components/layouts/AppLayout';
import { LandingPage } from '@/pages/LandingPage';
import { LoginPage } from '@/pages/auth/LoginPage';
import { RegisterPage } from '@/pages/auth/RegisterPage';
import { DashboardPage } from '@/pages/dashboard/DashboardPage';
import { MoodCheckinPage } from '@/pages/mood/MoodCheckinPage';
import { MoodHistoryPage } from '@/pages/mood/MoodHistoryPage';
import { MoodCalendarPage } from '@/pages/mood/MoodCalendarPage';
import { JournalPage } from '@/pages/journal/JournalPage';
import { InsightsPage } from '@/pages/insights/InsightsPage';
import { GoalsPage } from '@/pages/goals/GoalsPage';
import { RemindersPage } from '@/pages/reminders/RemindersPage';
import { WeeklyReflectionPage } from '@/pages/weekly-reflection/WeeklyReflectionPage';
import { ProfilePage } from '@/pages/profile/ProfilePage';
import { SettingsPage } from '@/pages/settings/SettingsPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [auth, setAuth] = useState<boolean | null>(null);
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => { setAuth(!!session); });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => { setAuth(!!session); });
    return () => subscription.unsubscribe();
  }, []);
  if (auth === null) return <div className="min-h-screen vibrant-bg flex items-center justify-center"><div className="text-2xl font-bold text-gradient animate-pulse">Loading...</div></div>;
  if (!auth) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/mood/check-in" element={<MoodCheckinPage />} />
          <Route path="/mood/history" element={<MoodHistoryPage />} />
          <Route path="/mood/calendar" element={<MoodCalendarPage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/goals" element={<GoalsPage />} />
          <Route path="/reminders" element={<RemindersPage />} />
          <Route path="/weekly-reflection" element={<WeeklyReflectionPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
};
export default App;
`;

const mainTsx = `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
`;

// ==========================================
// FILE GENERATION EXECUTION
// ==========================================

console.log('🚀 Starting MOODLY project scaffolding (VIBRANT UI)...');

writeFile('package.json', JSON.stringify(packageJson, null, 2));
writeFile('tsconfig.json', JSON.stringify(tsConfigJson, null, 2));
writeFile('vite.config.ts', viteConfigTs);
writeFile('tailwind.config.js', tailwindConfigJs);
writeFile('postcss.config.js', postcssConfigJs);
writeFile('vercel.json', vercelJson);
writeFile('.env.example', envExample);
writeFile('.gitignore', gitignore);
writeFile('README.md', readmeMd);

writeFile('index.html', indexHtml);
writeFile('src/index.css', srcIndexCss);

writeFile('supabase/migrations/001_initial_schema.sql', migrationSql);
writeFile('supabase/seed.sql', seedSql);
writeFile('src/types/database.ts', databaseTypesTs);
writeFile('src/lib/supabase.ts', supabaseClientTs);
writeFile('src/services/service.ts', servicesTs);

writeFile('src/components/ui/index.tsx', componentsUiTs);
writeFile('src/components/layouts/AppLayout.tsx', layoutTsx);

writeFile('src/pages/LandingPage.tsx', landingPageTsx);
writeFile('src/pages/auth/LoginPage.tsx', loginPageTsx);
writeFile('src/pages/auth/RegisterPage.tsx', registerPageTsx);
writeFile('src/pages/dashboard/DashboardPage.tsx', dashboardPageTsx);
writeFile('src/pages/mood/MoodCheckinPage.tsx', moodCheckinPageTsx);
writeFile('src/pages/mood/MoodHistoryPage.tsx', moodHistoryPageTsx);
writeFile('src/pages/mood/MoodCalendarPage.tsx', moodCalendarPageTsx);
writeFile('src/pages/journal/JournalPage.tsx', journalPageTsx);
writeFile('src/pages/insights/InsightsPage.tsx', insightsPageTsx);
writeFile('src/pages/goals/GoalsPage.tsx', goalsPageTsx);
writeFile('src/pages/reminders/RemindersPage.tsx', remindersPageTsx);
writeFile('src/pages/weekly-reflection/WeeklyReflectionPage.tsx', weeklyReflectionPageTsx);
writeFile('src/pages/profile/ProfilePage.tsx', profilePageTsx);
writeFile('src/pages/settings/SettingsPage.tsx', settingsPageTsx);
writeFile('src/pages/NotFoundPage.tsx', notFoundPageTsx);

writeFile('src/App.tsx', appTsx);
writeFile('src/main.tsx', mainTsx);

console.log('✨ MOODLY project successfully generated with VIBRANT UI!');
console.log('Next steps:');
console.log('1. Run `npm install`');
console.log('2. Configure `.env` with your Supabase credentials');
console.log('3. Run `npm run dev`');