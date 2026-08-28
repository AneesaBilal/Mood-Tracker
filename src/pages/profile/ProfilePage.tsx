import React, { useEffect, useState } from 'react';
import { Card, Button, Input } from '@/components/ui';
import { profileService } from '@/services/service';
import { supabase } from '@/lib/supabase';
import type { Profile } from '@/types/database';

export const ProfilePage: React.FC = () => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  useEffect(() => { async function load() { const { data: { user } } = await supabase.auth.getUser(); if (!user) return; const p = await profileService.getProfile(user.id); if (p) { setProfile(p); setFullName(p.full_name); } } load(); }, []);
  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault(); const { data: { user } } = await supabase.auth.getUser(); if (!user) return; setLoading(true);
    const updated = await profileService.updateProfile(user.id, { full_name: fullName }); setProfile(updated); setLoading(false);
  };

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div><h1 className="text-3xl font-extrabold tracking-tight text-gradient">Profile Settings</h1><p className="text-slate-500 text-sm mt-1">Manage your personal account details.</p></div>
      <Card><form onSubmit={handleUpdate} className="space-y-4"><div><label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Full Name</label><Input value={fullName} onChange={e => setFullName(e.target.value)} /></div><Button type="submit" disabled={loading}>{loading ? 'Saving...' : 'Save Changes'}</Button></form></Card>
    </div>
  );
};
