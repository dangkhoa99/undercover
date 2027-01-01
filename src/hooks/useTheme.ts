import { useEffect } from 'react';

import { Themes, ThemeSettings } from '@/constants';
import { useSettingsStore } from '@/stores';

/** Applies the chosen theme to <html> and keeps the browser's theme-color meta in sync. */
export const useTheme = () => {
  const theme = useSettingsStore((state) => {
    return state.theme;
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle(ThemeSettings.DARK_CLASS, theme === Themes.DARK);

    const background = getComputedStyle(root)
      .getPropertyValue(ThemeSettings.BACKGROUND_VARIABLE)
      .trim();
    const meta = document.querySelector(ThemeSettings.COLOR_META);

    if (meta && background) {
      meta.setAttribute('content', background);
    }

    return () => {};
  }, [theme]);
};
