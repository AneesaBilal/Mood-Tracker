import React, { useEffect, useState } from 'react';
import { Card, Button } from '@/components/ui';
import { reminderService } from '@/services/service';
import { supabase } from '@/lib/supabase';
import type { Reminder } from '@/types/database';

export const RemindersPage: React.FC = () => {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  useEffect(() => { async function load() { const { data: { user } } = await supabase.auth.getUser(); if (!user) return; const items = await reminderService.getReminders(user.id); setReminders(items); } load(); }, []);
  const toggleReminder = async (id: string, enabled: boolean) => { await reminderService.updateReminder(id, { enabled: !enabled }); setReminders(reminders.map(r => r.id === id ? { ...r, enabled: !enabled } : r)); };

  return (
    <div className="space-y-6">
      <div><h1 className="text-3xl font-extrabold tracking-tight text-gradient">Reminders</h1><p className="text-slate-500 text-sm mt-1">Configure your notification preferences.</p></div>
      <div className="space-y-4">
        {reminders.map(r => (
          <Card key={r.id} className="flex justify-between items-center hover:-translate-y-1">
            <div><p className="font-semibold">{r.title}</p><p className="text-xs text-slate-400">Time: {r.reminder_time}</p></div>
            <Button variant={r.enabled ? 'primary' : 'secondary'} size="sm" onClick={() => toggleReminder(r.id, r.enabled)}>{r.enabled ? 'Enabled' : 'Disabled'}</Button>
          </Card>
        ))}
      </div>
    </div>
  );
};
