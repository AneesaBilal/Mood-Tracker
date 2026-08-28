import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { AppLayout } from '@/components/layouts/AppLayout';
import { LandingPage } from '@/pages/LandingPage';
import { LoginPage } from '@/pages/auth/LoginPage';
import { RegisterPage } from '@/pages/auth/RegisterPage';
import { DashboardPage } from '@/pages/dashboard/DashboardPage';
import { MoodCheckinPage } from '@/pages/mood/MoodCheckinPage';
import { MoodHistoryPage } from '@/pages/mood/MoodHistoryPage';
import { MoodCalendarPage } from '@/pages/mood/MoodCalendarPage';
import { JournalPage } from '@/pages/journal/JournalPage';
import { InsightsPage } from '@/pages/insights/InsightsPage';
import { GoalsPage } from '@/pages/goals/GoalsPage';
import { RemindersPage } from '@/pages/reminders/RemindersPage';
import { WeeklyReflectionPage } from '@/pages/weekly-reflection/WeeklyReflectionPage';
import { ProfilePage } from '@/pages/profile/ProfilePage';
import { SettingsPage } from '@/pages/settings/SettingsPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [auth, setAuth] = useState<boolean | null>(null);
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => { setAuth(!!session); });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => { setAuth(!!session); });
    return () => subscription.unsubscribe();
  }, []);
  if (auth === null) return <div className="min-h-screen vibrant-bg flex items-center justify-center"><div className="text-2xl font-bold text-gradient animate-pulse">Loading...</div></div>;
  if (!auth) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/mood/check-in" element={<MoodCheckinPage />} />
          <Route path="/mood/history" element={<MoodHistoryPage />} />
          <Route path="/mood/calendar" element={<MoodCalendarPage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/goals" element={<GoalsPage />} />
          <Route path="/reminders" element={<RemindersPage />} />
          <Route path="/weekly-reflection" element={<WeeklyReflectionPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
};
export default App;
