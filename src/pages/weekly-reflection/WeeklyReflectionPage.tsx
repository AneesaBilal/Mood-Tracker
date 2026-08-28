import React from 'react';
import { Card } from '@/components/ui';
export const WeeklyReflectionPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div><h1 className="text-3xl font-extrabold tracking-tight text-gradient">Weekly Reflection</h1><p className="text-slate-500 text-sm mt-1">Review your week and plan ahead.</p></div>
      <Card className="text-center py-16"><p className="text-slate-500">Weekly reflection summary and prompts.</p></Card>
    </div>
  );
};
