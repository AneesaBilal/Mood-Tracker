import React, { useEffect, useState } from 'react';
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
                  className={`p-3 rounded-xl border text-sm font-medium transition-all ${selectedMood === m ? 'border-indigo-500 bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg scale-105' : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'}`}>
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
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${selectedContexts.includes(c.id) ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-transparent shadow-sm' : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'}`}>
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
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${selectedActivities.includes(a.id) ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-transparent shadow-sm' : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'}`}>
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
