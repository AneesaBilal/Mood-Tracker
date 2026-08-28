import React, { useEffect, useState } from 'react';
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
