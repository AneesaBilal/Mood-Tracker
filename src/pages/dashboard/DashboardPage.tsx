import React, { useEffect, useState } from 'react';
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
