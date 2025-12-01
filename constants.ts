import { EmotionType } from './types';

export const APP_NAME = "Companion Journey";

export const LEVELS = {
  XP_MULTIPLIER: 100, // XP needed = level^2 * 100
};

export const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'vi', name: 'Tiếng Việt', flag: '🇻🇳' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'pt', name: 'Português', flag: '🇧🇷' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
];

export const EMOTIONS_CONFIG: Record<EmotionType, { color: string; icon: string; labelKey: string }> = {
  [EmotionType.HAPPY]: { color: 'bg-yellow-400', icon: 'sentiment_very_satisfied', labelKey: 'emotions.happy' },
  [EmotionType.SAD]: { color: 'bg-blue-400', icon: 'sentiment_dissatisfied', labelKey: 'emotions.sad' },
  [EmotionType.ANGRY]: { color: 'bg-red-500', icon: 'mood_bad', labelKey: 'emotions.angry' },
  [EmotionType.ANXIOUS]: { color: 'bg-purple-500', icon: 'psychology', labelKey: 'emotions.anxious' },
  [EmotionType.LONELY]: { color: 'bg-gray-400', icon: 'person_outline', labelKey: 'emotions.lonely' },
  [EmotionType.GRATEFUL]: { color: 'bg-green-500', icon: 'volunteer_activism', labelKey: 'emotions.grateful' },
  [EmotionType.HOPEFUL]: { color: 'bg-sky-400', icon: 'wb_sunny', labelKey: 'emotions.hopeful' },
  [EmotionType.STRUGGLING]: { color: 'bg-orange-500', icon: 'warning', labelKey: 'emotions.struggling' },
};

// Placeholder for badge definitions (Phase 1)
export const BADGES = [
  { id: 'first_step', nameKey: 'badges.first_step', icon: 'footprint', rarity: 'common' },
  { id: 'week_warrior', nameKey: 'badges.week_warrior', icon: 'date_range', rarity: 'common' },
];