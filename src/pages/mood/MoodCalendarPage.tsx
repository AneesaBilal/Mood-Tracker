import React, { useEffect, useState } from 'react';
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
          className={`min-h-[100px] p-2 border border-slate-100 dark:border-slate-800 transition-all hover:shadow-md ${!isSameMonth(day, monthStart) ? 'bg-slate-50/50 dark:bg-slate-900/30 text-slate-400' : 'bg-white dark:bg-slate-900'}`}
        >
          <div className="flex flex-col h-full">
            <span className={`text-sm font-medium mb-1 ${isSameDay(day, new Date()) ? 'bg-indigo-600 text-white w-7 h-7 rounded-full flex items-center justify-center' : ''}`}>
              {format(cloneDay, 'd')}
            </span>
            {checkin && (
              <div className={`flex-1 rounded-lg p-2 text-white ${moodColors[checkin.mood] || 'bg-indigo-500'} flex flex-col justify-between`}>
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
              <div className={`w-3 h-3 rounded ${moodColors[mood]}`}></div>
              <span>{emoji} {mood}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
