import React, { createContext, useState, useEffect, ReactNode, useContext, useLayoutEffect } from 'react';

export const DARK_MODE_KEY = 'dark-mode';
export type THEME_MODE = 'dark' | 'light' | 'auto';

interface ContextProps {
  mode: THEME_MODE;
  setMode: (mode: THEME_MODE) => void;
}

interface Props {
  children: ReactNode;
}

export const ThemeContext = createContext<ContextProps | undefined>(undefined);

export const useThemeContext = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useThemeContext must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider: React.FC<Props> = ({ children }) => {
  const storageMode = localStorage.getItem(DARK_MODE_KEY);
  const [mode, setMode] = useState<THEME_MODE>(storageMode as THEME_MODE);
  const [osDark, setOsDark] = useState(false);

  useLayoutEffect(() => {
    if (window.matchMedia!) {
      const osDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setOsDark(osDarkMode);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-prefers-color-scheme', mode == 'dark' ? 'dark' : 'light');
    localStorage.setItem(DARK_MODE_KEY, String(mode));
  }, [mode]);

  useEffect(() => {
    if (mode == 'auto') {
      document.documentElement.setAttribute('data-prefers-color-scheme', osDark ? 'dark' : 'light');
    }
  }, [mode, osDark]);

  return <ThemeContext.Provider value={{ mode, setMode }}>{children}</ThemeContext.Provider>;
};
