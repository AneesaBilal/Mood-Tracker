import { supabase } from '@/lib/supabase';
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
  async getCheckins(userId: string): Promise<Checkin[]> { const { data, error } = await supabase.from('moodly_checkins').select(`*, moodly_checkin_emotions(emotion_id, moodly_emotions(*)), moodly_checkin_contexts(context_id, moodly_contexts(*)), moodly_checkin_activities(activity_id, moodly_activities(*))`).eq('user_id', userId).order('checkin_date', { ascending: false }); if (error) throw error; return (data || []).map((item: any) => ({ ...item, emotions: item.moodly_checkin_emotions?.map((e: any) => e.moodly_emotions) || [], contexts: item.moodly_checkin_contexts?.map((c: any) => c.moodly_contexts) || [], activities: item.moodly_checkin_activities?.map((a: any) => a.moodly_activities) || [] })); },
  async createCheckin(userId: string, payload: { mood: string; mood_score: number; note?: string; checkin_date: string; emotionIds: string[]; contextIds: string[]; activityIds: string[] }): Promise<Checkin> { const { data: checkin, error } = await supabase.from('moodly_checkins').insert({ user_id: userId, mood: payload.mood, mood_score: payload.mood_score, note: payload.note, checkin_date: payload.checkin_date }).select().single(); if (error) throw error; if (payload.emotionIds.length > 0) await supabase.from('moodly_checkin_emotions').insert(payload.emotionIds.map(id => ({ checkin_id: checkin.id, emotion_id: id }))); if (payload.contextIds.length > 0) await supabase.from('moodly_checkin_contexts').insert(payload.contextIds.map(id => ({ checkin_id: checkin.id, context_id: id }))); if (payload.activityIds.length > 0) await supabase.from('moodly_checkin_activities').insert(payload.activityIds.map(id => ({ checkin_id: checkin.id, activity_id: id }))); return checkin; },
  async deleteCheckin(id: string): Promise<void> { const { error } = await supabase.from('moodly_checkins').delete().eq('id', id); if (error) throw error; }
};

export const journalService = {
  async getEntries(userId: string): Promise<JournalEntry[]> { const { data, error } = await supabase.from('moodly_journal_entries').select(`*, moodly_journal_entry_tags(tag_id, moodly_journal_tags(*))`).eq('user_id', userId).order('entry_date', { ascending: false }); if (error) throw error; return (data || []).map((item: any) => ({ ...item, tags: item.moodly_journal_entry_tags?.map((t: any) => t.moodly_journal_tags) || [] })); },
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
