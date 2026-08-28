import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { supabase } from '@/lib/supabase';
import { Button, Input, Card } from '@/components/ui';
import { Mail, Lock, Sparkles } from 'lucide-react';

const schema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});
type FormData = z.infer<typeof schema>;

export const LoginPage: React.FC = () => {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { register, handleSubmit, setValue, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setLoading(true); setError(null);
    const { error } = await supabase.auth.signInWithPassword({ email: data.email, password: data.password });
    setLoading(false);
    if (error) setError(error.message); else navigate('/dashboard');
  };

  const fillDemo = () => { setValue('email', 'demo@moodly.app'); setValue('password', 'demopassword123'); };

  return (
    <div className="min-h-screen vibrant-bg flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

      <Card className="max-w-md w-full relative z-10">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg mx-auto mb-4">M</div>
          <h1 className="text-3xl font-bold tracking-tight text-gradient">Welcome back</h1>
          <p className="text-sm text-slate-500 mt-2">Please enter your details to sign in</p>
        </div>

        {error && (<div className="mb-4 p-3 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 rounded-xl text-sm">{error}</div>)}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2"><Mail className="w-4 h-4" /> Email</label>
            <Input type="email" placeholder="you@example.com" {...register('email')} />
            {errors.email && <p className="text-xs text-rose-500 mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2"><Lock className="w-4 h-4" /> Password</label>
            <Input type="password" placeholder="••••••••" {...register('password')} />
            {errors.password && <p className="text-xs text-rose-500 mt-1">{errors.password.message}</p>}
          </div>
          <Button type="submit" className="w-full py-3 text-base" disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</Button>
        </form>

        <div className="mt-6 pt-6 border-t border-slate-200/50 dark:border-slate-800/50 text-center">
          <Button variant="secondary" size="sm" onClick={fillDemo} className="w-full mb-4"><Sparkles className="w-4 h-4 mr-2" /> Fill Demo Account</Button>
          <p className="text-sm text-slate-500">Don't have an account? <Link to="/register" className="text-indigo-600 font-semibold hover:underline">Sign up</Link></p>
        </div>
      </Card>
    </div>
  );
};
