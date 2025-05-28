import React, { createContext, useState, useEffect, ReactNode, useContext } from 'react';

type language = 'en' | 'fa';

interface LanguageContextType {
  language: language;
  setLanguage: (lang: language) => void;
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
  const storageLang = localStorage.getItem('lang') as language;
  const [language, setLanguage] = useState<language>(storageLang || 'en');
  const [isRTL, setIsRTL] = useState<boolean>(language === 'fa');

  useEffect(() => {
    localStorage.setItem('lang', language);
    document.documentElement.setAttribute('dir', language === 'fa' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', language);
    setIsRTL(language === 'fa');
  }, [language]);

  return <LanguageContext.Provider value={{ language, setLanguage, isRTL }}>{children}</LanguageContext.Provider>;
};
