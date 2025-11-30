import { ConfigProvider, MappingAlgorithm, theme } from 'antd';
import React, { createContext, useState, useEffect, ReactNode, useContext, useLayoutEffect } from 'react';

export const DARK_MODE_KEY = 'theme';
export const FONT_SIZE_KEY = 'font-size';
export type THEME_MODE = 'dark' | 'light' | 'auto';

interface ContextProps {
  mode: THEME_MODE;
  setMode: (mode: THEME_MODE) => void;
  fontSize: number;
  setFontSize: (size: number) => void;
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
  const storageFontSize = localStorage.getItem(FONT_SIZE_KEY);
  const [mode, setMode] = useState<THEME_MODE>(storageMode as THEME_MODE);
  const [fontSize, setFontSize] = useState<number>(Number(storageFontSize) || 14);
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

  useEffect(() => {
    localStorage.setItem(FONT_SIZE_KEY, fontSize.toString());
  }, [fontSize]);

  return (
    <ThemeContext.Provider value={{ mode, setMode, fontSize, setFontSize }}>
      <ConfigProvider
        theme={{
          algorithm: antTheme,
          cssVar: true,
          token: {
            fontFamily: 'vazir',
            fontSize: fontSize,
          },
        }}
      >
        {children}
      </ConfigProvider>
    </ThemeContext.Provider>
  );
};
