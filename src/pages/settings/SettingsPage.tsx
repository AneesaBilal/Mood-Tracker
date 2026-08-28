import React from 'react';
import { Card, Button } from '@/components/ui';
export const SettingsPage: React.FC = () => {
  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div><h1 className="text-3xl font-extrabold tracking-tight text-gradient">Application Settings</h1><p className="text-slate-500 text-sm mt-1">Configure preferences and data export.</p></div>
      <Card className="space-y-4"><h2 className="text-lg font-semibold">Data Export</h2><p className="text-sm text-slate-500">Download your check-ins and journal entries as JSON.</p><Button variant="secondary" onClick={() => alert('Export feature ready.')}>Export Data</Button></Card>
    </div>
  );
};
