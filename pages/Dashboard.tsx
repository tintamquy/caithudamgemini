import React from 'react';
import { useStore } from '../store/useStore';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { LanguageSelector } from '../components/LanguageSelector';
import { BADGES } from '../constants';

export const Dashboard: React.FC = () => {
  const user = useStore((state) => state.user);
  const setUser = useStore((state) => state.setUser);
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-900 text-white pb-20">
        {/* Header */}
        <header className="sticky top-0 z-30 glass-panel border-b border-white/5 px-4 py-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-emerald-600 rounded-lg flex items-center justify-center">
                    <span className="material-icons-round text-white text-sm">spa</span>
                </div>
                <h1 className="font-bold text-lg tracking-tight">Companion</h1>
            </div>
            <div className="flex items-center gap-3">
                <LanguageSelector />
                <button 
                    onClick={handleLogout}
                    className="p-2 text-slate-400 hover:text-white transition-colors"
                >
                    <span className="material-icons-round">logout</span>
                </button>
            </div>
        </header>

        <main className="p-4 max-w-4xl mx-auto space-y-6">
            {/* Welcome Section */}
            <section className="mt-2">
                <h2 className="text-2xl font-bold mb-1">{t('dashboard.welcome', { name: user.displayName })}</h2>
                <p className="text-slate-400 text-sm">Ready to continue your journey today?</p>
            </section>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="glass-panel p-4 rounded-xl border border-white/5 relative overflow-hidden group">
                     <div className="absolute -right-2 -top-2 w-16 h-16 bg-orange-500/20 rounded-full blur-xl group-hover:bg-orange-500/30 transition-all"></div>
                     <span className="block text-2xl font-bold text-white mb-1">🔥 {user.currentStreak}</span>
                     <span className="text-xs text-slate-400 uppercase tracking-wider font-medium">{t('dashboard.streak')}</span>
                </div>
                <div className="glass-panel p-4 rounded-xl border border-white/5 relative overflow-hidden group">
                     <div className="absolute -right-2 -top-2 w-16 h-16 bg-blue-500/20 rounded-full blur-xl group-hover:bg-blue-500/30 transition-all"></div>
                     <span className="block text-2xl font-bold text-white mb-1">⭐ {user.level}</span>
                     <span className="text-xs text-slate-400 uppercase tracking-wider font-medium">Level</span>
                </div>
                {/* Placeholders for future stats */}
                <div className="glass-panel p-4 rounded-xl border border-white/5 relative overflow-hidden hidden md:block">
                     <span className="block text-2xl font-bold text-white mb-1">0</span>
                     <span className="text-xs text-slate-400 uppercase tracking-wider font-medium">Badges</span>
                </div>
                <div className="glass-panel p-4 rounded-xl border border-white/5 relative overflow-hidden hidden md:block">
                     <span className="block text-2xl font-bold text-white mb-1">0</span>
                     <span className="text-xs text-slate-400 uppercase tracking-wider font-medium">XP</span>
                </div>
            </div>

            {/* Main Action - Check In */}
            <button 
                onClick={() => alert("Check-in Feature Coming Phase 2")}
                className="w-full py-6 rounded-2xl bg-gradient-to-r from-teal-500 to-emerald-600 shadow-lg shadow-teal-500/20 relative overflow-hidden group hover:scale-[1.01] transition-transform active:scale-[0.99]"
            >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                <span className="relative z-10 flex flex-col items-center justify-center">
                    <span className="material-icons-round text-3xl mb-1">add_reaction</span>
                    <span className="font-bold text-lg">{t('dashboard.checkIn')}</span>
                </span>
            </button>

            {/* Badges Preview */}
            <section>
                <div className="flex justify-between items-center mb-4">
                    <h3 className="font-semibold text-lg text-slate-200">Recent Badges</h3>
                    <button className="text-xs text-teal-400 hover:text-teal-300">View All</button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {BADGES.map(badge => (
                        <div key={badge.id} className="glass-panel p-4 rounded-xl flex flex-col items-center justify-center text-center opacity-50 hover:opacity-100 transition-opacity border border-white/5">
                            <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center mb-2">
                                <span className="material-icons-round text-slate-500">{badge.icon}</span>
                            </div>
                            <span className="text-xs font-medium text-slate-300">{t(badge.nameKey)}</span>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    </div>
  );
};