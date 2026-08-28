import React, { useEffect, useState } from 'react';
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
