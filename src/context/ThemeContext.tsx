import React, { createContext, useContext, useEffect, useState } from 'react';
import { LocalStorageService } from '../services/storage/localStorageService';
import { appConfig } from '../config/appConfig';

export type Theme =
  | 'obsidian'
  | 'library'
  | 'midnight'
  | 'crimson'
  | 'forest'
  | 'paper'
  | 'paper-modern'
  | 'light'
  | 'dark'
  | 'system';

export interface ThemeOption {
  id: 'obsidian' | 'library' | 'midnight' | 'crimson' | 'forest' | 'paper' | 'paper-modern';
  label: string;
  hindiLabel: string;
  swatch: string;
  accent: string;
  isLight?: boolean;
}

export const APP_THEMES: ThemeOption[] = [
  { id: 'obsidian', label: 'Obsidian Neon', hindiLabel: 'डार्क नियॉन', swatch: '#06080F', accent: '#A855F7' },
  { id: 'library', label: 'Warm Library', hindiLabel: 'किताब लाइब्रेरी', swatch: '#18120D', accent: '#F97316' },
  { id: 'midnight', label: 'Midnight Ink', hindiLabel: 'मिडनाइट ब्लू', swatch: '#040814', accent: '#22D3EE' },
  { id: 'crimson', label: 'Crimson Velvet', hindiLabel: 'डार्क रेड', swatch: '#14060A', accent: '#EF4444' },
  { id: 'forest', label: 'Forest Study', hindiLabel: 'ग्रीन स्टडी', swatch: '#05110D', accent: '#10B981' },
  { id: 'paper', label: 'Paper Book', hindiLabel: 'किताब पेज (Classic)', swatch: '#F4EFE6', accent: '#B45309', isLight: true },
  { id: 'paper-modern', label: 'Modern Paper', hindiLabel: 'मॉडर्न पेपर (Roboto)', swatch: '#F4EFE6', accent: '#0F5257', isLight: true },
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
  if (theme === 'dark' || theme === 'system') return 'obsidian';
  if (theme === 'light') return 'paper';
  return APP_THEMES.some((t) => t.id === theme) ? (theme as ThemeOption['id']) : 'obsidian';
}

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>(() => {
    return LocalStorageService.getItem<Theme>(appConfig.storageKeys.themePreference, 'obsidian');
  });

  const activeThemeId = normalizeThemeId(theme);
  const isDark = activeThemeId !== 'paper' && activeThemeId !== 'paper-modern';

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', activeThemeId);
    root.setAttribute('data-paper', isDark ? 'false' : 'true');

    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [activeThemeId, isDark]);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    LocalStorageService.setItem(appConfig.storageKeys.themePreference, newTheme);
  };

  const toggleTheme = () => {
    setTheme(isDark ? 'paper' : 'obsidian');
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
