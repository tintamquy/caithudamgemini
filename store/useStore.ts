import { create } from 'zustand';
import { AuthState, UserProfile } from '../types';

interface AppStore extends AuthState {
  language: string;
  setLanguage: (lang: string) => void;
  // UI States
  isMobileMenuOpen: boolean;
  toggleMobileMenu: () => void;
}

export const useStore = create<AppStore>((set) => ({
  // Auth State
  user: null,
  loading: true,
  error: null,
  setUser: (user: UserProfile | null) => set({ user }),
  setLoading: (loading: boolean) => set({ loading }),
  setError: (error: string | null) => set({ error }),
  updateUserStats: (stats: Partial<UserProfile>) => 
    set((state) => ({ 
      user: state.user ? { ...state.user, ...stats } : null 
    })),

  // App State
  language: 'en',
  setLanguage: (language: string) => set({ language }),
  
  isMobileMenuOpen: false,
  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
}));