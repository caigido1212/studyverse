'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type ThemeMode = 'dark' | 'light' | 'soft';
export type FontSizeMode = 'small' | 'normal' | 'large';
export type LanguageMode = 'vi' | 'bilingual';

interface SettingsState {
  theme: ThemeMode;
  fontSize: FontSizeMode;
  language: LanguageMode;
  reduceMotion: boolean;
  focusMode: boolean;
  dailyGoalMinutes: 15 | 30 | 45 | 60;
  autoShowHintOnWrong: boolean;

  setTheme: (theme: ThemeMode) => void;
  toggleQuickTheme: () => void;
  setFontSize: (size: FontSizeMode) => void;
  setLanguage: (lang: LanguageMode) => void;
  setReduceMotion: (v: boolean) => void;
  setFocusMode: (v: boolean) => void;
  setDailyGoalMinutes: (mins: 15 | 30 | 45 | 60) => void;
  setAutoShowHintOnWrong: (v: boolean) => void;
  resetDefaults: () => void;
}

const DEFAULT_SETTINGS = {
  theme: 'dark' as ThemeMode,
  fontSize: 'normal' as FontSizeMode,
  language: 'vi' as LanguageMode,
  reduceMotion: false,
  focusMode: false,
  dailyGoalMinutes: 30 as 15 | 30 | 45 | 60,
  autoShowHintOnWrong: true,
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...DEFAULT_SETTINGS,

      setTheme: (theme) => set({ theme }),
      toggleQuickTheme: () =>
        set((state) => ({
          theme: state.theme === 'dark' ? 'light' : 'dark',
        })),
      setFontSize: (fontSize) => set({ fontSize }),
      setLanguage: (language) => set({ language }),
      setReduceMotion: (reduceMotion) => set({ reduceMotion }),
      setFocusMode: (focusMode) => set({ focusMode }),
      setDailyGoalMinutes: (dailyGoalMinutes) => set({ dailyGoalMinutes }),
      setAutoShowHintOnWrong: (autoShowHintOnWrong) => set({ autoShowHintOnWrong }),
      resetDefaults: () => set({ ...DEFAULT_SETTINGS }),
    }),
    {
      name: 'studyverse_settings_v1',
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
