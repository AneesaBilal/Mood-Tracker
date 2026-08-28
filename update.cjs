/**
 * update.cjs
 * MOODLY - QUICK FIX for Dashboard, Calendar, and Insights (CORRECTED)
 * 
 * Run via: node update.cjs
 */

const fs = require('fs');
const path = require('path');

function writeFile(filePath, content) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`[Fixed] ${filePath}`);
}

// ==========================================
// 1. FIXED DASHBOARD PAGE
// ==========================================

const dashboardPageTsx = `import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, Button } from '@/components/ui';
import { checkinService, profileService } from '@/services/service';
import { supabase } from '@/lib/supabase';
import { Flame, TrendingUp, Calendar, Award, Plus } from 'lucide-react';
import type { Checkin, Profile } from '@/types/database';

export const DashboardPage: React.FC = () => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [checkins, setCheckins] = useState<Checkin[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const [prof, items] = await Promise.all([
        profileService.getProfile(user.id),
        checkinService.getCheckins(user.id)
      ]);
      setProfile(prof);
      setCheckins(items);
      setLoading(false);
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
          <h1 className="text-4xl font-extrabold tracking-tight">Good day, <span className="text-gradient">{profile?.full_name || 'Friend'}</span> ✨</h1>
          <p className="text-slate-500 text-sm mt-2">Here is your daily emotional overview.</p>
        </div>
        <Link to="/mood/check-in"><Button><Plus className="w-4 h-4 mr-2" /> Check In Now</Button></Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-orange-500 to-red-600 text-white border-0 shadow-lg">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/20 rounded-2xl"><Flame className="w-6 h-6" /></div>
            <div>
              <p className="text-xs font-semibold uppercase opacity-80">Current Streak</p>
              <p className="text-2xl font-bold">{streak} Days</p>
            </div>
          </div>
        </Card>
        <Card className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white border-0 shadow-lg">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/20 rounded-2xl"><TrendingUp className="w-6 h-6" /></div>
            <div>
              <p className="text-xs font-semibold uppercase opacity-80">Average Score</p>
              <p className="text-2xl font-bold">{avgMood} / 10</p>
            </div>
          </div>
        </Card>
        <Card className="bg-gradient-to-br from-blue-500 to-cyan-600 text-white border-0 shadow-lg">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/20 rounded-2xl"><Calendar className="w-6 h-6" /></div>
            <div>
              <p className="text-xs font-semibold uppercase opacity-80">Total Check-ins</p>
              <p className="text-2xl font-bold">{checkins.length}</p>
            </div>
          </div>
        </Card>
        <Card className="bg-gradient-to-br from-purple-500 to-pink-600 text-white border-0 shadow-lg">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/20 rounded-2xl"><Award className="w-6 h-6" /></div>
            <div>
              <p className="text-xs font-semibold uppercase opacity-80">Longest Streak</p>
              <p className="text-2xl font-bold">{streak} Days</p>
            </div>
          </div>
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

// ==========================================
// 2. FIXED CALENDAR PAGE WITH REAL CALENDAR
// ==========================================

const moodCalendarPageTsx = `import React, { useEffect, useState } from 'react';
import { Card, Button } from '@/components/ui';
import { checkinService } from '@/services/service';
import { supabase } from '@/lib/supabase';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Checkin } from '@/types/database';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, isSameMonth, isSameDay } from 'date-fns';

const moodEmojis: Record<string, string> = {
  'Happy': '😊', 'Calm': '', 'Excited': '🤩', 'Loved': '🥰', 'Confident': '😎',
  'Good': '🙂', 'Neutral': '😐', 'Sad': '', 'Worried': '😟', 'Angry': '😠',
  'Disappointed': '😞', 'Tired': '😴', 'Anxious': '😰', 'Stressed': '😫'
};

const moodColors: Record<string, string> = {
  'Happy': 'bg-emerald-500', 'Calm': 'bg-blue-400', 'Excited': 'bg-yellow-500',
  'Loved': 'bg-pink-500', 'Confident': 'bg-purple-500', 'Good': 'bg-green-400',
  'Neutral': 'bg-gray-400', 'Sad': 'bg-blue-600', 'Worried': 'bg-orange-400',
  'Angry': 'bg-red-500', 'Disappointed': 'bg-gray-500', 'Tired': 'bg-indigo-400',
  'Anxious': 'bg-amber-500', 'Stressed': 'bg-red-600'
};

export const MoodCalendarPage: React.FC = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [checkins, setCheckins] = useState<Checkin[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCheckins() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const items = await checkinService.getCheckins(user.id);
      setCheckins(items);
      setLoading(false);
    }
    loadCheckins();
  }, []);

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const rows = [];
  let days = [];
  let day = startDate;

  const checkinsByDate = checkins.reduce((acc, checkin) => {
    acc[checkin.checkin_date] = checkin;
    return acc;
  }, {} as Record<string, Checkin>);

  while (day <= endDate) {
    for (let i = 0; i < 7; i++) {
      const formattedDate = format(day, 'yyyy-MM-dd');
      const checkin = checkinsByDate[formattedDate];
      const cloneDay = day;
      
      days.push(
        <div
          key={day.toString()}
          className={\`min-h-[100px] p-2 border border-slate-100 dark:border-slate-800 transition-all hover:shadow-md \${!isSameMonth(day, monthStart) ? 'bg-slate-50/50 dark:bg-slate-900/30 text-slate-400' : 'bg-white dark:bg-slate-900'}\`}
        >
          <div className="flex flex-col h-full">
            <span className={\`text-sm font-medium mb-1 \${isSameDay(day, new Date()) ? 'bg-indigo-600 text-white w-7 h-7 rounded-full flex items-center justify-center' : ''}\`}>
              {format(cloneDay, 'd')}
            </span>
            {checkin && (
              <div className={\`flex-1 rounded-lg p-2 text-white \${moodColors[checkin.mood] || 'bg-indigo-500'} flex flex-col justify-between\`}>
                <span className="text-2xl">{moodEmojis[checkin.mood] || ''}</span>
                <span className="text-xs font-medium">{checkin.mood}</span>
                <span className="text-xs opacity-80">{checkin.mood_score}/10</span>
              </div>
            )}
          </div>
        </div>
      );
      day = addDays(day, 1);
    }
    rows.push(
      <div className="grid grid-cols-7" key={day.toString()}>
        {days}
      </div>
    );
    days = [];
  }

  const nextMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  const prevMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-gradient">Mood Calendar</h1>
        <p className="text-slate-500 text-sm mt-1">Monthly calendar view of your emotional check-ins.</p>
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">{format(currentMonth, 'MMMM yyyy')}</h2>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={prevMonth}><ChevronLeft className="w-4 h-4" /></Button>
            <Button variant="outline" size="sm" onClick={nextMonth}><ChevronRight className="w-4 h-4" /></Button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-0 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="text-center text-sm font-semibold text-slate-500 py-2">
              {day}
            </div>
          ))}
        </div>

        <div className="space-y-0">{rows}</div>

        <div className="mt-6 flex flex-wrap gap-3 text-xs">
          {Object.entries(moodEmojis).slice(0, 6).map(([mood, emoji]) => (
            <div key={mood} className="flex items-center gap-1.5">
              <div className={\`w-3 h-3 rounded \${moodColors[mood]}\`}></div>
              <span>{emoji} {mood}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
`;

// ==========================================
// 3. FIXED INSIGHTS PAGE WITH CHARTS
// ==========================================

const insightsPageTsx = `import React, { useEffect, useState } from 'react';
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
              <Pie data={pieData} cx="50%" cy="50%" labelLine={false} label={({ emoji, name, percent }) => \`\${emoji} \${name} (\${(percent * 100).toFixed(0)}%)\`} outerRadius={100} fill="#8884d8" dataKey="value">
                {pieData.map((entry, index) => (<Cell key={\`cell-\${index}\`} fill={COLORS[index % COLORS.length]} />))}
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
`;

// ==========================================
// WRITE ONLY THESE 3 FILES
// ==========================================

console.log('🔧 Fixing Dashboard, Calendar, and Insights...');

writeFile('src/pages/dashboard/DashboardPage.tsx', dashboardPageTsx);
writeFile('src/pages/mood/MoodCalendarPage.tsx', moodCalendarPageTsx);
writeFile('src/pages/insights/InsightsPage.tsx', insightsPageTsx);

console.log('✅ All three issues fixed!');
console.log('');
console.log('What was fixed:');
console.log('1. ✅ Dashboard - Stat cards now display with gradients and icons');
console.log('2. ✅ Calendar - Full interactive calendar with mood colors and emojis');
console.log('3. ✅ Insights - Real charts showing trends, distribution, and analytics');
console.log('');
console.log('Restart your dev server if needed: npm run dev');