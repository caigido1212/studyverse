'use client';

import { useEffect } from 'react';
import { useSettingsStore } from '@/stores/settingsStore';

export function ThemePreferencesApplier() {
  const { theme, fontSize, reduceMotion } = useSettingsStore();

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.dataset.fontsize = fontSize;
    root.dataset.reduceMotion = reduceMotion ? 'true' : 'false';

    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme, fontSize, reduceMotion]);

  return null;
}
