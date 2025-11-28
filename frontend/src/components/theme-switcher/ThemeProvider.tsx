import { ConfigProvider, MappingAlgorithm, theme } from 'antd';
import React, { createContext, useState, useEffect, ReactNode, useContext, useLayoutEffect } from 'react';

export const DARK_MODE_KEY = 'theme';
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
  const [antTheme, setAntTheme] = useState<MappingAlgorithm[]>([theme.defaultAlgorithm]);

  useLayoutEffect(() => {
    if (window.matchMedia!) {
      const osDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setOsDark(osDarkMode);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-prefers-color-scheme', mode == 'dark' ? 'dark' : 'light');
    localStorage.setItem(DARK_MODE_KEY, String(mode));
    if (mode == 'dark') setAntTheme([theme.darkAlgorithm]);
    else setAntTheme([theme.defaultAlgorithm]);
  }, [mode]);

  useEffect(() => {
    if (mode == 'auto') {
      document.documentElement.setAttribute('data-prefers-color-scheme', osDark ? 'dark' : 'light');
      if (osDark) setAntTheme([theme.darkAlgorithm]);
      else setAntTheme([theme.defaultAlgorithm]);
    }
  }, [mode, osDark]);

  return (
    <ThemeContext.Provider value={{ mode, setMode }}>
      <ConfigProvider
        theme={{
          algorithm: antTheme,
          cssVar: true,
          token: {
            fontFamily: 'vazir',
            fontSize: 15,
          },
        }}
      >
        {children}
      </ConfigProvider>
    </ThemeContext.Provider>
  );
};
