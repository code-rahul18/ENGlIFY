import React, { createContext, useContext, useEffect, useState } from 'react';
import { LocalStorageService } from '../services/storage/localStorageService';
import { appConfig } from '../config/appConfig';

export type Theme =
  | 'paper'
  | 'library'
  | 'obsidian'
  | 'midnight'
  | 'crimson'
  | 'forest'
  | 'paper-modern'
  | 'light'
  | 'dark'
  | 'system';

export interface ThemeOption {
  id: 'paper' | 'library';
  label: string;
  hindiLabel: string;
  swatch: string;
  accent: string;
  isLight?: boolean;
}

export const APP_THEMES: ThemeOption[] = [
  { id: 'paper', label: 'Paper Book', hindiLabel: 'किताब पेज (Classic)', swatch: '#F4EFE6', accent: '#9A3412', isLight: true },
  { id: 'library', label: 'Warm Library', hindiLabel: 'वॉर्म लाइब्रेरी', swatch: '#18120D', accent: '#C2410C' },
];

interface ThemeContextType {
  theme: Theme;
  activeThemeId: ThemeOption['id'];
  isDark: boolean;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function normalizeThemeId(theme: Theme): ThemeOption['id'] {
  if (theme === 'library' || theme === 'dark') return 'library';
  return 'paper';
}

const THEME_META_COLOR: Record<ThemeOption['id'], string> = {
  paper: '#EFE6D3',
  library: '#120E0A',
};

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>(() => {
    return LocalStorageService.getItem<Theme>(appConfig.storageKeys.themePreference, 'paper');
  });

  const activeThemeId = normalizeThemeId(theme);
  const isDark = activeThemeId === 'library';

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', activeThemeId);
    root.setAttribute('data-paper', isDark ? 'false' : 'true');
    root.style.colorScheme = isDark ? 'dark' : 'only light';

    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', THEME_META_COLOR[activeThemeId]);
    }

    const metaColorScheme = document.querySelector('meta[name="color-scheme"]');
    if (metaColorScheme) {
      metaColorScheme.setAttribute('content', isDark ? 'dark' : 'only light');
    }
  }, [activeThemeId, isDark]);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    LocalStorageService.setItem(appConfig.storageKeys.themePreference, newTheme);
  };

  const toggleTheme = () => {
    setTheme(isDark ? 'paper' : 'library');
  };

  return (
    <ThemeContext.Provider value={{ theme, activeThemeId, isDark, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
