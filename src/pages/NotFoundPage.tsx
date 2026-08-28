import React from 'react';
import { Link } from 'react-router-dom';
import { Button, Card } from '@/components/ui';
export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen vibrant-bg flex items-center justify-center p-6">
      <Card className="max-w-md w-full text-center space-y-4">
        <h1 className="text-6xl font-extrabold text-gradient">404</h1>
        <p className="text-slate-500 text-sm">Looks like this page took a wrong turn.</p>
        <Link to="/dashboard"><Button className="w-full">Back to Dashboard</Button></Link>
      </Card>
    </div>
  );
};
