export type MoodType = 'Happy' | 'Calm' | 'Excited' | 'Loved' | 'Confident' | 'Good' | 'Neutral' | 'Sad' | 'Worried' | 'Angry' | 'Disappointed' | 'Tired' | 'Anxious' | 'Stressed';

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
