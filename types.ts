export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  currentStreak: number;
  longestStreak: number;
  level: number;
  xp: number;
  language: string;
  badges: string[];
  createdAt: number;
  lastCheckIn?: number;
}

export interface AuthState {
  user: UserProfile | null;
  loading: boolean;
  error: string | null;
  setUser: (user: UserProfile | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  updateUserStats: (stats: Partial<UserProfile>) => void;
}

export enum EmotionType {
  HAPPY = 'happy',
  SAD = 'sad',
  ANGRY = 'angry',
  ANXIOUS = 'anxious',
  LONELY = 'lonely',
  GRATEFUL = 'grateful',
  HOPEFUL = 'hopeful',
  STRUGGLING = 'struggling'
}

export interface CheckIn {
  id: string;
  uid: string;
  emotion: EmotionType;
  intensity: number;
  trigger?: string;
  aiResponse: string;
  timestamp: number;
  xpEarned: number;
}

export interface Badge {
  id: string;
  nameKey: string;
  descKey: string;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary' | 'mythic';
  category: 'consistency' | 'emotional' | 'community' | 'growth' | 'secret';
}