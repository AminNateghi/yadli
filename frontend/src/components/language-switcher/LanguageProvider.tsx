import React, { createContext, useState, useEffect, ReactNode, useContext } from 'react';
import { LANGUAGE } from '@shared/dist';

const LANG_KEY = 'lang';
const defaultLanguage = 'fa-formal';

interface LanguageContextType {
  language: LANGUAGE;
  setLanguage: (lang: LANGUAGE) => void;
  isRTL: boolean;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface Props {
  children: ReactNode;
}

export const useLanguageContext = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguageContext must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider: React.FC<Props> = ({ children }) => {
  const storageLang = localStorage.getItem(LANG_KEY) as LANGUAGE;
  const [language, setLanguage] = useState<LANGUAGE>(storageLang || defaultLanguage);
  const [isRTL, setIsRTL] = useState<boolean>(language.includes('fa'));

  useEffect(() => {
    localStorage.setItem(LANG_KEY, language);
    document.documentElement.setAttribute('dir', language.includes('fa') ? 'rtl' : 'ltr');
    document.documentElement.setAttribute(LANG_KEY, language);
    setIsRTL(language.includes('fa'));
  }, [language]);

  return <LanguageContext.Provider value={{ language, setLanguage, isRTL }}>{children}</LanguageContext.Provider>;
};
