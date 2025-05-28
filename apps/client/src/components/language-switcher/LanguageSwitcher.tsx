import React from 'react';
import { useTranslation } from './useTranslation';
import { LanguageContext, useLanguageContext } from './LanguageProvider';

export const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useLanguageContext()

  return (
    <div>
      <button
        onClick={() => setLanguage('en')}
        disabled={language === 'en'}
      >
        English
      </button>
      <button
        onClick={() => setLanguage('fa')}
        disabled={language === 'fa'}
      >
        فارسی
      </button>
    </div>
  );
};
