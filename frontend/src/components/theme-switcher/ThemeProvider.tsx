import { ConfigProvider, MappingAlgorithm, theme } from 'antd';
import React, { createContext, useState, useEffect, ReactNode, useContext, useLayoutEffect } from 'react';

export const DARK_MODE_KEY = 'theme';
export const FONT_SIZE_KEY = 'font-size';
export const FONT_NAME_KEY = 'font-name';
export type THEME_MODE = 'dark' | 'light' | 'auto';
export type FONT_NAME = 'Segoe UI' | 'yekan' | 'bakh' | 'vazir' | 'samin' | 'iransans' | 'shabnam' | 'kahroba';

const defaultTheme = 'auto';
const defaultFontName = 'vazir';
const defaultFontSize = 14;

interface ContextProps {
  mode: THEME_MODE;
  setMode: (mode: THEME_MODE) => void;
  fontSize: number;
  setFontSize: (size: number) => void;
  font: FONT_NAME;
  setFont: (fontName: FONT_NAME) => void;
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
  const storageFontName = localStorage.getItem(FONT_NAME_KEY);
  const [mode, setMode] = useState<THEME_MODE>(storageMode ? (storageMode as THEME_MODE) : defaultTheme);
  const [fontSize, setFontSize] = useState<number>(Number(storageFontSize) || defaultFontSize);
  const [font, setFont] = useState<FONT_NAME>(storageFontName ? (storageFontName as FONT_NAME) : defaultFontName);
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

  useEffect(() => {
    localStorage.setItem(FONT_NAME_KEY, String(font));
  }, [font]);

  return (
    <ThemeContext.Provider value={{ mode, setMode, fontSize, setFontSize, font, setFont }}>
      <ConfigProvider
        theme={{
          algorithm: antTheme,
          token: {
            fontFamily: font,
            fontSize: fontSize,
          },
        }}
      >
        {children}
      </ConfigProvider>
    </ThemeContext.Provider>
  );
};
