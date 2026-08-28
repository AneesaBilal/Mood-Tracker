import React from 'react';
import { Link } from 'react-router-dom';
import { Button, Card } from '@/components/ui';
import { Smile, BookOpen, BarChart3, Target, ArrowRight, Sparkles, Heart, Zap } from 'lucide-react';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen vibrant-bg text-slate-900 dark:text-slate-100 overflow-hidden relative">
      {/* Animated Background Blobs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

      {/* Navbar */}
      <nav className="border-b border-slate-200/50 dark:border-slate-800/50 sticky top-0 glass-card z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between relative z-10">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">M</div>
            <span className="text-xl font-bold tracking-tight text-gradient">Moodly</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-sm font-medium hover:text-indigo-600 transition-colors">Sign In</Link>
            <Link to="/register"><Button size="sm">Get Started</Button></Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-20 md:py-32 text-center px-6 max-w-5xl mx-auto relative z-10">
        <div className="inline-flex items-center gap-2 bg-white/60 dark:bg-slate-800/60 backdrop-blur-md text-indigo-600 dark:text-indigo-400 px-4 py-2 rounded-full text-sm font-semibold mb-8 border border-indigo-100 dark:border-indigo-900 shadow-sm animate-float">
          <Sparkles className="w-4 h-4" />✨ Understand your mood. Build a better day.
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
          Your personal space for <br />
          <span className="text-gradient">reflection and emotional clarity</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          Track how you feel, reflect on your experiences, discover emotional patterns, and build consistent self-awareness with Moodly.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/register"><Button size="lg" className="w-full sm:w-auto text-lg px-8 py-4">Start Tracking Free <ArrowRight className="ml-2 w-5 h-5" /></Button></Link>
          <Link to="/login"><Button variant="outline" size="lg" className="w-full sm:w-auto text-lg px-8 py-4">Sign In</Button></Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need for <span className="text-gradient">mindful reflection</span></h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg">Designed with modern aesthetics and robust security to keep your personal data private.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="flex flex-col items-start group hover:-translate-y-2">
              <div className="p-4 bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-2xl mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <Smile className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">Daily Check-Ins</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">Log moods, scores, secondary emotions, contexts, and activities in seconds.</p>
            </Card>
            <Card className="flex flex-col items-start group hover:-translate-y-2">
              <div className="p-4 bg-gradient-to-br from-pink-500 to-rose-600 text-white rounded-2xl mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <BookOpen className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">Private Journaling</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">Write detailed reflections, tag entries, favorite highlights, and search effortlessly.</p>
            </Card>
            <Card className="flex flex-col items-start group hover:-translate-y-2">
              <div className="p-4 bg-gradient-to-br from-amber-500 to-orange-600 text-white rounded-2xl mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <BarChart3 className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">Deep Insights</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">Visualize trends, activity correlations, score distributions, and streaks over time.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 relative z-10">
        <div className="max-w-4xl mx-auto glass-card rounded-3xl p-12 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <Heart className="w-8 h-8 text-rose-500 mx-auto mb-2" />
              <p className="text-3xl font-bold text-gradient">100%</p>
              <p className="text-sm text-slate-500">Private & Secure</p>
            </div>
            <div className="space-y-2">
              <Zap className="w-8 h-8 text-amber-500 mx-auto mb-2" />
              <p className="text-3xl font-bold text-gradient">Fast</p>
              <p className="text-sm text-slate-500">Instant Check-ins</p>
            </div>
            <div className="space-y-2">
              <Target className="w-8 h-8 text-indigo-500 mx-auto mb-2" />
              <p className="text-3xl font-bold text-gradient">Goals</p>
              <p className="text-sm text-slate-500">Track Progress</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-200/50 dark:border-slate-800/50 text-center text-sm text-slate-500 px-6 relative z-10">
        <p className="mb-2">Moodly is a personal reflection and mood tracking tool. It does not provide medical diagnosis.</p>
        <p>© 2026 Moodly. All rights reserved.</p>
      </footer>
    </div>
  );
};
