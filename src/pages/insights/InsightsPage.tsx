import React, { useEffect, useState } from 'react';
import { Card } from '@/components/ui';
import { checkinService } from '@/services/service';
import { supabase } from '@/lib/supabase';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { Checkin } from '@/types/database';
import { format } from 'date-fns';

const COLORS = ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ef4444', '#14b8a6'];

const moodEmojis: Record<string, string> = {
  'Happy': '😊', 'Calm': '', 'Excited': '🤩', 'Loved': '🥰', 'Confident': '😎',
  'Good': '🙂', 'Neutral': '😐', 'Sad': '', 'Worried': '😟', 'Angry': '😠',
  'Disappointed': '😞', 'Tired': '😴', 'Anxious': '😰', 'Stressed': '😫'
};

export const InsightsPage: React.FC = () => {
  const [checkins, setCheckins] = useState<Checkin[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCheckins() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const items = await checkinService.getCheckins(user.id);
      setCheckins(items.sort((a, b) => new Date(a.checkin_date).getTime() - new Date(b.checkin_date).getTime()));
      setLoading(false);
    }
    loadCheckins();
  }, []);

  const moodTrendData = checkins.map(c => ({
    date: format(new Date(c.checkin_date), 'MMM d'),
    score: c.mood_score,
    mood: c.mood
  }));

  const moodDistribution = checkins.reduce((acc, checkin) => {
    acc[checkin.mood] = (acc[checkin.mood] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const pieData = Object.entries(moodDistribution).map(([name, value]) => ({
    name,
    value,
    emoji: moodEmojis[name] || '😐'
  }));

  const averageScoreByMood = Object.entries(moodDistribution).map(([mood, count]) => ({
    mood,
    emoji: moodEmojis[mood] || '😐',
    count,
    avgScore: Math.round(checkins.filter(c => c.mood === mood).reduce((sum, c) => sum + c.mood_score, 0) / count)
  }));

  if (loading) {
    return (
      <div className="space-y-6">
        <div><h1 className="text-3xl font-extrabold tracking-tight text-gradient">Insights & Analytics</h1><p className="text-slate-500 text-sm mt-1">Discover emotional trends and correlations from your records.</p></div>
        <Card className="text-center py-16"><p className="text-slate-500">Loading your data...</p></Card>
      </div>
    );
  }

  if (checkins.length === 0) {
    return (
      <div className="space-y-6">
        <div><h1 className="text-3xl font-extrabold tracking-tight text-gradient">Insights & Analytics</h1><p className="text-slate-500 text-sm mt-1">Discover emotional trends and correlations from your records.</p></div>
        <Card className="text-center py-16"><p className="text-slate-500">No check-ins yet. Start tracking to see insights!</p></Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-gradient">Insights & Analytics</h1>
        <p className="text-slate-500 text-sm mt-1">Discover emotional trends and correlations from your records.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="lg:col-span-2">
          <h2 className="text-xl font-bold mb-4">Mood Score Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={moodTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="date" stroke="#64748b" />
              <YAxis domain={[0, 10]} stroke="#64748b" />
              <Tooltip />
              <Line type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={3} activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h2 className="text-xl font-bold mb-4">Mood Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" labelLine={false} label={({ emoji, name, percent }) => `${emoji} ${name} (${(percent * 100).toFixed(0)}%)`} outerRadius={100} fill="#8884d8" dataKey="value">
                {pieData.map((entry, index) => (<Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h2 className="text-xl font-bold mb-4">Average Score by Mood</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={averageScoreByMood}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="mood" stroke="#64748b" />
              <YAxis domain={[0, 10]} stroke="#64748b" />
              <Tooltip formatter={(value: number) => [value + '/10', 'Avg Score']} />
              <Bar dataKey="avgScore" fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="lg:col-span-2">
          <h2 className="text-xl font-bold mb-4">Summary Statistics</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-xl">
              <p className="text-3xl font-bold">{checkins.length}</p>
              <p className="text-sm opacity-80">Total Check-ins</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-emerald-500 to-teal-600 text-white rounded-xl">
              <p className="text-3xl font-bold">{(checkins.reduce((acc, c) => acc + c.mood_score, 0) / checkins.length).toFixed(1)}</p>
              <p className="text-sm opacity-80">Average Score</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-orange-500 to-red-600 text-white rounded-xl">
              <p className="text-3xl font-bold">{Math.max(...checkins.map(c => c.mood_score))}</p>
              <p className="text-sm opacity-80">Highest Score</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-blue-500 to-cyan-600 text-white rounded-xl">
              <p className="text-3xl font-bold">{Math.min(...checkins.map(c => c.mood_score))}</p>
              <p className="text-sm opacity-80">Lowest Score</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
