export type GenreKey = 'all' | 'action' | 'rpg' | 'indie' | 'adventure';

export type PlayStatus = 'playing' | 'finished';

export type TabId = 'home' | 'settings' | 'profile';

export type Language = 'fa' | 'en';

export type ThemeMode = 'light' | 'dark';

export type FontSizeOption = 'small' | 'medium' | 'large';

export interface GameNote {
  id: string;
  text: string;
  createdAt: string; // ISO string
}

export interface Game {
  id: string;
  titleFa: string;
  titleEn: string;
  developerFa: string;
  developerEn: string;
  genre: Exclude<GenreKey, 'all'>;
  releaseYear: number;
  summaryFa: string;
  summaryEn: string;
  cover: string;
  heroTaglineFa?: string;
  heroTaglineEn?: string;
  featured?: boolean;
  platforms: string[];
  criticScore: number;
}

export interface GameUserData {
  favorite: boolean;
  score: number | null; // 1..100
  status: PlayStatus;
  notes: GameNote[];
  updatedAt: string;
}

export interface UserProfile {
  displayName: string;
  handle: string;
  email: string;
  bio: string;
  avatarId: string;
}

export interface AppSettings {
  theme: ThemeMode;
  fontSize: FontSizeOption;
  language: Language;
  jalaliDates: boolean;
  notifications: {
    gameUpdates: boolean;
    noteReplies: boolean;
    weeklyDigest: boolean;
  };
  publicProfile: boolean;
}

export interface ActivityItem {
  id: string;
  gameId: string;
  type: 'favorite' | 'score' | 'status' | 'note';
  value?: string | number;
  timestamp: string;
}

export interface PersistedState {
  userGames: Record<string, GameUserData>;
  profile: UserProfile;
  settings: AppSettings;
  activities: ActivityItem[];
}
