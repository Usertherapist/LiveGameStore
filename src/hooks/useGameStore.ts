import { useCallback, useEffect, useState } from 'react';
import type {
  ActivityItem,
  AppSettings,
  GameUserData,
  PersistedState,
  PlayStatus,
  UserProfile,
} from '../types';

const STORAGE_KEY = 'livegamestore_v1';

const DEFAULT_STATE: PersistedState = {
  userGames: {
    'ash-horizon': {
      favorite: true,
      score: 96,
      status: 'playing',
      notes: [
        {
          id: 'note-seed-1',
          text: 'طراحی محیط و نورپردازی منطقه درخت زرین فوق‌العاده است. باس سوم چالش عالی داشت!',
          createdAt: '2026-12-20T14:30:00.000Z',
        },
      ],
      updatedAt: '2026-12-20T14:30:00.000Z',
    },
    'silk-song': {
      favorite: true,
      score: 94,
      status: 'playing',
      notes: [],
      updatedAt: '2026-12-18T11:15:00.000Z',
    },
    'red-sands': {
      favorite: true,
      score: 92,
      status: 'finished',
      notes: [],
      updatedAt: '2026-12-15T19:00:00.000Z',
    },
  },
  profile: {
    displayName: 'آرش کریمی',
    handle: 'arash_plays',
    email: 'arash@livegamestore.app',
    bio: 'علاقه‌مند به بازی‌های نقش‌آفرینی، مستقل و تجربه‌های داستان‌محور.',
    avatarId: 'crimson',
  },
  settings: {
    theme: 'light',
    fontSize: 'medium',
    language: 'fa',
    jalaliDates: true,
    notifications: {
      gameUpdates: true,
      noteReplies: true,
      weeklyDigest: false,
    },
    publicProfile: true,
  },
  activities: [
    {
      id: 'act-1',
      gameId: 'ash-horizon',
      type: 'score',
      value: 96,
      timestamp: '2026-12-20T14:30:00.000Z',
    },
    {
      id: 'act-2',
      gameId: 'silk-song',
      type: 'favorite',
      timestamp: '2026-12-18T11:15:00.000Z',
    },
    {
      id: 'act-3',
      gameId: 'red-sands',
      type: 'score',
      value: 92,
      timestamp: '2026-12-15T19:00:00.000Z',
    },
  ],
};

function getEmptyGameData(): GameUserData {
  return {
    favorite: false,
    score: null,
    status: 'finished',
    notes: [],
    updatedAt: new Date().toISOString(),
  };
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      userGames: parsed.userGames ?? DEFAULT_STATE.userGames,
      profile: { ...DEFAULT_STATE.profile, ...(parsed.profile ?? {}) },
      settings: {
        ...DEFAULT_STATE.settings,
        ...(parsed.settings ?? {}),
        notifications: {
          ...DEFAULT_STATE.settings.notifications,
          ...(parsed.settings?.notifications ?? {}),
        },
      },
      activities: Array.isArray(parsed.activities) ? parsed.activities : DEFAULT_STATE.activities,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useGameStore() {
  const [state, setState] = useState<PersistedState>(loadState);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [state]);

  // Apply theme, dir, lang, font-size to document root
  useEffect(() => {
    const root = document.documentElement;
    const { theme, language, fontSize } = state.settings;

    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute('content', theme);
    }

    root.lang = language;
    root.dir = language === 'fa' ? 'rtl' : 'ltr';
    root.setAttribute('data-font-size', fontSize);
  }, [state.settings]);

  // Sync across tabs
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        setState(loadState());
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const pushActivity = (
    activities: ActivityItem[],
    entry: Omit<ActivityItem, 'id' | 'timestamp'>
  ): ActivityItem[] => {
    const next: ActivityItem = {
      ...entry,
      id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toISOString(),
    };
    return [next, ...activities].slice(0, 20);
  };

  const toggleFavorite = useCallback((gameId: string) => {
    setState((prev) => {
      const current = prev.userGames[gameId] ?? getEmptyGameData();
      const nextFav = !current.favorite;
      const now = new Date().toISOString();
      return {
        ...prev,
        userGames: {
          ...prev.userGames,
          [gameId]: { ...current, favorite: nextFav, updatedAt: now },
        },
        activities: nextFav
          ? pushActivity(prev.activities, { gameId, type: 'favorite' })
          : prev.activities,
      };
    });
  }, []);

  const setScore = useCallback((gameId: string, score: number | null) => {
    setState((prev) => {
      const current = prev.userGames[gameId] ?? getEmptyGameData();
      const now = new Date().toISOString();
      return {
        ...prev,
        userGames: {
          ...prev.userGames,
          [gameId]: { ...current, score, updatedAt: now },
        },
        activities:
          score !== null
            ? pushActivity(prev.activities, { gameId, type: 'score', value: score })
            : prev.activities,
      };
    });
  }, []);

  const setPlayStatus = useCallback((gameId: string, status: PlayStatus) => {
    setState((prev) => {
      const current = prev.userGames[gameId] ?? getEmptyGameData();
      const now = new Date().toISOString();
      return {
        ...prev,
        userGames: {
          ...prev.userGames,
          [gameId]: { ...current, status, updatedAt: now },
        },
        activities: pushActivity(prev.activities, { gameId, type: 'status', value: status }),
      };
    });
  }, []);

  const addNote = useCallback((gameId: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setState((prev) => {
      const current = prev.userGames[gameId] ?? getEmptyGameData();
      const now = new Date().toISOString();
      const newNote = {
        id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        text: trimmed,
        createdAt: now,
      };
      return {
        ...prev,
        userGames: {
          ...prev.userGames,
          [gameId]: {
            ...current,
            notes: [newNote, ...current.notes],
            updatedAt: now,
          },
        },
        activities: pushActivity(prev.activities, { gameId, type: 'note' }),
      };
    });
  }, []);

  const deleteNote = useCallback((gameId: string, noteId: string) => {
    setState((prev) => {
      const current = prev.userGames[gameId];
      if (!current) return prev;
      return {
        ...prev,
        userGames: {
          ...prev.userGames,
          [gameId]: {
            ...current,
            notes: current.notes.filter((n) => n.id !== noteId),
            updatedAt: new Date().toISOString(),
          },
        },
      };
    });
  }, []);

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...patch,
        notifications: patch.notifications
          ? { ...prev.settings.notifications, ...patch.notifications }
          : prev.settings.notifications,
      },
    }));
  }, []);

  const updateProfile = useCallback((patch: Partial<UserProfile>) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch },
    }));
  }, []);

  const exportBackup = useCallback(() => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `livegamestore-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [state]);

  const resetAllData = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    setState(DEFAULT_STATE);
  }, []);

  const getGameData = useCallback(
    (gameId: string): GameUserData => state.userGames[gameId] ?? getEmptyGameData(),
    [state.userGames]
  );

  return {
    state,
    getGameData,
    toggleFavorite,
    setScore,
    setPlayStatus,
    addNote,
    deleteNote,
    updateSettings,
    updateProfile,
    exportBackup,
    resetAllData,
  };
}
