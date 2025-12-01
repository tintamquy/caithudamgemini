import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { LanguageSelector } from '../components/LanguageSelector';
import { useStore } from '../store/useStore';
import { useNavigate } from 'react-router-dom';
import { UserProfile } from '../types';

export const AuthPage: React.FC = () => {
  const { t } = useTranslation();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  
  const setUser = useStore((state) => state.setUser);
  const navigate = useNavigate();

  // Mock Authentication for Phase 1 Demo
  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg('');

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      if (email && password) {
         // Create mock user
         const mockUser: UserProfile = {
             uid: 'mock-user-123',
             email: email,
             displayName: name || email.split('@')[0],
             photoURL: null,
             currentStreak: 0,
             longestStreak: 0,
             level: 1,
             xp: 0,
             language: 'en',
             badges: [],
             createdAt: Date.now()
         };
         
         setUser(mockUser);
         navigate('/dashboard');
      } else {
          setErrorMsg(t('auth.error'));
      }
    } catch (err) {
      console.error(err);
      setErrorMsg(t('auth.error'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 relative overflow-hidden bg-slate-900">
      {/* Dynamic Background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
         <div className="absolute -top-20 -left-20 w-96 h-96 bg-purple-600/30 rounded-full blur-[100px] animate-pulse"></div>
         <div className="absolute top-1/2 -right-20 w-80 h-80 bg-teal-500/20 rounded-full blur-[100px]"></div>
         <div className="absolute -bottom-20 left-1/3 w-96 h-96 bg-pink-600/20 rounded-full blur-[100px]"></div>
      </div>

      <div className="absolute top-4 right-4 z-20">
        <LanguageSelector />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md glass-panel rounded-2xl p-8 shadow-2xl border border-white/10"
      >
        <div className="text-center mb-8">
          <motion.div 
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="w-16 h-16 bg-gradient-to-br from-teal-400 to-emerald-600 rounded-xl mx-auto mb-4 flex items-center justify-center shadow-lg shadow-teal-500/30"
          >
            <span className="material-icons-round text-3xl text-white">spa</span>
          </motion.div>
          <h1 className="text-3xl font-bold text-white mb-2">{isLogin ? t('auth.welcomeBack') : t('auth.startJourney')}</h1>
          <p className="text-slate-400">{t('auth.subtitle')}</p>
        </div>

        <form onSubmit={handleAuth} className="space-y-4">
          {!isLogin && (
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-400 ml-1">{t('auth.name')}</label>
              <div className="relative">
                <span className="material-icons-round absolute left-3 top-3 text-slate-500 text-sm">person</span>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-10 py-3 text-white focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition-all placeholder:text-slate-600"
                  placeholder={t('auth.name')}
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-400 ml-1">{t('auth.email')}</label>
            <div className="relative">
              <span className="material-icons-round absolute left-3 top-3 text-slate-500 text-sm">email</span>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-10 py-3 text-white focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition-all placeholder:text-slate-600"
                placeholder="name@example.com"
                required
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-400 ml-1">{t('auth.password')}</label>
            <div className="relative">
              <span className="material-icons-round absolute left-3 top-3 text-slate-500 text-sm">lock</span>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-10 py-3 text-white focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition-all placeholder:text-slate-600"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          {errorMsg && (
            <p className="text-red-400 text-xs text-center">{errorMsg}</p>
          )}

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-400 hover:to-emerald-500 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-teal-500/20 transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            ) : (
              <>
                {isLogin ? t('auth.submitLogin') : t('auth.submitSignup')}
                <span className="material-icons-round text-sm">arrow_forward</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-slate-400 text-sm">
            {isLogin ? t('auth.noAccount') : t('auth.haveAccount')}
            <button 
              onClick={() => {
                  setIsLogin(!isLogin);
                  setErrorMsg('');
              }}
              className="text-teal-400 font-medium ml-1 hover:text-teal-300 hover:underline transition-colors"
            >
              {isLogin ? t('auth.signup') : t('auth.login')}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
};