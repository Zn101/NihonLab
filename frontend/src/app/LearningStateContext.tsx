import React, { createContext, useContext, useState, useEffect } from 'react';
import { LocalizedText } from '@/types/domain';
import { apiFetch } from '@/lib/apiClient';

export interface MistakeItem {
  id: string;
  questionJp: string;
  wrongChosen: string;
  correctAnswer: string;
  options: string[];
  explanation: LocalizedText;
  intervalDays: number;
  topicTag: string;
  dueToday: boolean;
}

export interface AuthUser {
  email: string;
  fullName: string;
  role: string;
}

interface LearningStateContextValue {
  currentStreak: number;
  freezeShields: number;
  completedToday: boolean;
  kanaCheckPassed: boolean;
  completedUnits: number[];
  checkpoint1Passed: boolean;
  backendConnected: boolean;
  authUser: AuthUser | null;
  savedCardIds: number[];
  mistakes: MistakeItem[];
  setAuthSession: (token: string, user: AuthUser) => void;
  logout: () => void;
  completeStudyActivity: (unitCompleted?: number) => void;
  passKanaCheck: () => void;
  markCheckpoint1Passed: () => void;
  toggleSavedCard: (cardId: number) => void;
  recordMistake: (item: Omit<MistakeItem, 'intervalDays' | 'dueToday'>) => void;
  reviewMistake: (id: string, passed: boolean) => void;
}

const INITIAL_MISTAKES: MistakeItem[] = [
  {
    id: 'seed-wo',
    questionJp: 'わたしは まいあさ パン（ ＿＿ ）たべます。',
    wrongChosen: 'に',
    correctAnswer: 'を',
    options: ['を', 'に', 'で', 'へ'],
    explanation: {
      vi: 'Động từ たべます (ăn) cần trợ từ を ngay sau tân ngữ trực tiếp (パン).',
      en: 'The verb たべます (eat) takes the direct object particle を after パン.',
    },
    intervalDays: 1,
    topicTag: 'particle_wo',
    dueToday: true,
  },
  {
    id: 'seed-shain',
    questionJp: 'さとうさんは IMCの （ ＿＿ ）です。',
    wrongChosen: 'かいしゃいん',
    correctAnswer: 'しゃいん',
    options: ['かいしゃいん', 'しゃいん', 'きょうし', 'がくせい'],
    explanation: {
      vi: 'Khi đi cùng tên công ty cụ thể (IMCの...), dùng しゃいん thay vì かいしゃいん.',
      en: 'With a specific company name (IMCの...), use しゃいん instead of かいしゃいん.',
    },
    intervalDays: 3,
    topicTag: 'vocab_shain',
    dueToday: true,
  },
];

const INTERVAL_LADDER = [1, 3, 7, 14, 30, 60];

const LearningStateContext = createContext<LearningStateContextValue | null>(null);

export const LearningStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentStreak, setCurrentStreak] = useState<number>(() => {
    const saved = localStorage.getItem('ng_streak');
    return saved ? parseInt(saved, 10) : 3;
  });
  const [freezeShields, setFreezeShields] = useState<number>(1);
  const [backendConnected, setBackendConnected] = useState<boolean>(false);
  const [authUser, setAuthUser] = useState<AuthUser | null>(() => {
    try {
      const raw = localStorage.getItem('auth_user');
      return raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch {
      return null;
    }
  });
  const [completedToday, setCompletedToday] = useState<boolean>(() => {
    const today = new Date().toISOString().slice(0, 10);
    return localStorage.getItem('ng_last_study_date') === today;
  });
  const [kanaCheckPassed, setKanaCheckPassed] = useState<boolean>(() => {
    return localStorage.getItem('ng_kana_passed') === 'true';
  });
  const [completedUnits, setCompletedUnits] = useState<number[]>(() => {
    try {
      const raw = localStorage.getItem('ng_completed_units');
      return raw ? (JSON.parse(raw) as number[]) : [];
    } catch {
      return [];
    }
  });
  const [checkpoint1Passed, setCheckpoint1Passed] = useState<boolean>(() => {
    return localStorage.getItem('ng_cp1_passed') === 'true';
  });
  const [savedCardIds, setSavedCardIds] = useState<number[]>(() => {
    try {
      const raw = localStorage.getItem('ng_saved_cards');
      return raw ? (JSON.parse(raw) as number[]) : [];
    } catch {
      return [];
    }
  });
  const [mistakes, setMistakes] = useState<MistakeItem[]>(() => {
    try {
      const raw = localStorage.getItem('ng_mistakes');
      return raw ? (JSON.parse(raw) as MistakeItem[]) : INITIAL_MISTAKES;
    } catch {
      return INITIAL_MISTAKES;
    }
  });

  useEffect(() => {
    localStorage.setItem('ng_streak', String(currentStreak));
  }, [currentStreak]);

  useEffect(() => {
    localStorage.setItem('ng_saved_cards', JSON.stringify(savedCardIds));
  }, [savedCardIds]);

  useEffect(() => {
    localStorage.setItem('ng_mistakes', JSON.stringify(mistakes));
  }, [mistakes]);

  const isStaticHost = () =>
    typeof window !== 'undefined' &&
    (window.location.hostname.endsWith('github.io') || import.meta.env.VITE_STATIC_ONLY === 'true');

  const hydrateFromBackend = async () => {
    if (isStaticHost()) return;
    const token = localStorage.getItem('access_token');
    if (!token) return;
    try {
      const [meRes, streakRes] = await Promise.all([
        apiFetch<{ data?: { email: string; fullName: string; role: string; kanaCheckPassed?: boolean } }>('/auth/me'),
        apiFetch<{ data?: { currentStreak?: number; freezeShields?: number } }>('/streak'),
      ]);
      setBackendConnected(true);
      if (meRes.data?.email) {
        const userObj: AuthUser = {
          email: meRes.data.email,
          fullName: meRes.data.fullName,
          role: meRes.data.role,
        };
        setAuthUser(userObj);
        localStorage.setItem('auth_user', JSON.stringify(userObj));
      }
      if (typeof meRes.data?.kanaCheckPassed === 'boolean') {
        setKanaCheckPassed(meRes.data.kanaCheckPassed);
      }
      if (typeof streakRes.data?.currentStreak === 'number') {
        setCurrentStreak(streakRes.data.currentStreak);
      }
      if (typeof streakRes.data?.freezeShields === 'number') {
        setFreezeShields(streakRes.data.freezeShields);
      }
    } catch {
      setBackendConnected(false);
    }
  };

  useEffect(() => {
    hydrateFromBackend();
  }, []);

  const setAuthSession = (token: string, user: AuthUser) => {
    localStorage.setItem('access_token', token);
    localStorage.setItem('auth_user', JSON.stringify(user));
    setAuthUser(user);
    hydrateFromBackend();
  };

  const logout = () => {
    if (localStorage.getItem('access_token')) {
      apiFetch('/auth/logout', { method: 'POST' }).catch(() => {});
    }
    localStorage.removeItem('access_token');
    localStorage.removeItem('auth_user');
    setAuthUser(null);
    setBackendConnected(false);
  };

  const completeStudyActivity = (unitCompleted?: number) => {
    if (typeof unitCompleted === 'number') {
      setCompletedUnits((prev) => {
        if (prev.includes(unitCompleted)) return prev;
        const next = [...prev, unitCompleted];
        localStorage.setItem('ng_completed_units', JSON.stringify(next));
        return next;
      });
    }
    const today = new Date().toISOString().slice(0, 10);
    if (!completedToday) {
      setCurrentStreak((s) => s + 1);
      setCompletedToday(true);
      localStorage.setItem('ng_last_study_date', today);
    }
    if (localStorage.getItem('access_token')) {
      apiFetch<{ data?: { currentStreak?: number; freezeShields?: number } }>(
        '/microlearning/session/complete',
        {
          method: 'POST',
          body: JSON.stringify({
            unitId: unitCompleted ?? 1,
            correctCount: 5,
            totalCards: 5,
            durationSeconds: 300,
          }),
        }
      )
        .then((res) => {
          if (typeof res.data?.currentStreak === 'number') {
            setCurrentStreak(res.data.currentStreak);
          }
          if (typeof res.data?.freezeShields === 'number') {
            setFreezeShields(res.data.freezeShields);
          }
        })
        .catch(() => {});
    }
  };

  const passKanaCheck = () => {
    setKanaCheckPassed(true);
    localStorage.setItem('ng_kana_passed', 'true');
    completeStudyActivity();
    if (localStorage.getItem('access_token')) {
      apiFetch('/auth/kana-check-pass', { method: 'POST' }).catch(() => {});
    }
  };

  const markCheckpoint1Passed = () => {
    setCheckpoint1Passed(true);
    localStorage.setItem('ng_cp1_passed', 'true');
  };

  const toggleSavedCard = (cardId: number) => {
    setSavedCardIds((prev) =>
      prev.includes(cardId) ? prev.filter((id) => id !== cardId) : [...prev, cardId]
    );
  };

  const recordMistake = (item: Omit<MistakeItem, 'intervalDays' | 'dueToday'>) => {
    setMistakes((prev) => {
      const exists = prev.find((m) => m.id === item.id);
      if (exists) {
        return prev.map((m) =>
          m.id === item.id
            ? { ...m, wrongChosen: item.wrongChosen, intervalDays: 1, dueToday: true }
            : m
        );
      }
      return [{ ...item, intervalDays: 1, dueToday: true }, ...prev];
    });
  };

  const reviewMistake = (id: string, passed: boolean) => {
    setMistakes((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m;
        if (!passed) {
          return { ...m, intervalDays: m.intervalDays >= 14 ? 3 : 1, dueToday: true };
        }
        const nextInterval =
          INTERVAL_LADDER.find((step) => step > m.intervalDays) ?? 60;
        return { ...m, intervalDays: nextInterval, dueToday: false };
      })
    );
  };

  return (
    <LearningStateContext.Provider
      value={{
        currentStreak,
        freezeShields,
        completedToday,
        kanaCheckPassed,
        completedUnits,
        checkpoint1Passed,
        backendConnected,
        authUser,
        savedCardIds,
        mistakes,
        setAuthSession,
        logout,
        completeStudyActivity,
        passKanaCheck,
        markCheckpoint1Passed,
        toggleSavedCard,
        recordMistake,
        reviewMistake,
      }}
    >
      {children}
    </LearningStateContext.Provider>
  );
};

export function useLearningState() {
  const ctx = useContext(LearningStateContext);
  if (!ctx) {
    throw new Error('useLearningState must be used inside LearningStateProvider');
  }
  return ctx;
}
