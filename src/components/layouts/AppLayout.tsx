import React, { useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Smile, Calendar, BookOpen, BarChart3, Target, Bell, Settings, User, LogOut, Menu, X, ShieldAlert } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui';

export const AppLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => { await supabase.auth.signOut(); navigate('/login'); };

  const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { label: 'Check-In', icon: Smile, path: '/mood/check-in' },
    { label: 'Mood History', icon: Calendar, path: '/mood/history' },
    { label: 'Calendar', icon: Calendar, path: '/mood/calendar' },
    { label: 'Journal', icon: BookOpen, path: '/journal' },
    { label: 'Insights', icon: BarChart3, path: '/insights' },
    { label: 'Goals', icon: Target, path: '/goals' },
    { label: 'Reminders', icon: Bell, path: '/reminders' },
    { label: 'Weekly Reflection', icon: BookOpen, path: '/weekly-reflection' },
    { label: 'Profile', icon: User, path: '/profile' },
    { label: 'Settings', icon: Settings, path: '/settings' },
  ];

  return (
    <div className="min-h-screen vibrant-bg flex">
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 glass-card border-r border-slate-200/50 dark:border-slate-800/50 flex flex-col transition-transform duration-200 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 border-b border-slate-200/50 dark:border-slate-800/50 flex items-center justify-between">
          <Link to="/dashboard" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">M</div>
            <span className="text-xl font-bold tracking-tight text-gradient">Moodly</span>
          </Link>
          <button className="lg:hidden text-slate-500" onClick={() => setSidebarOpen(false)}><X className="w-5 h-5" /></button>
        </div>
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path} onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${active ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg' : 'text-slate-600 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-800/50'}`}>
                <Icon className="w-5 h-5" />{item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-slate-200/50 dark:border-slate-800/50">
          <Button variant="ghost" className="w-full justify-start text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30" onClick={handleLogout}>
            <LogOut className="w-5 h-5 mr-3" />Logout
          </Button>
        </div>
      </aside>

      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        <header className="sticky top-0 z-40 glass-card border-b border-slate-200/50 dark:border-slate-800/50 h-16 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <button className="lg:hidden text-slate-700 dark:text-slate-300" onClick={() => setSidebarOpen(true)}><Menu className="w-6 h-6" /></button>
            <div className="text-xs text-amber-800 dark:text-amber-300 px-3 py-1.5 rounded-lg border border-amber-200 dark:border-amber-800/50 flex items-center gap-1.5 bg-amber-50/80 dark:bg-amber-950/30 backdrop-blur-sm">
              <ShieldAlert className="w-3.5 h-3.5" />Moodly is a personal reflection tool, not medical advice.
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/mood/check-in"><Button size="sm">✨ Quick Check-In</Button></Link>
          </div>
        </header>
        <main className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto"><Outlet /></main>
      </div>
    </div>
  );
};
