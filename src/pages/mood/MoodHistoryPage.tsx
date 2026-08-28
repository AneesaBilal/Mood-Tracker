import React, { useEffect, useState } from 'react';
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
