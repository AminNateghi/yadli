import { useLanguageContext } from './LanguageProvider';
import { NestedKeyOf, TranslationKeys } from './TranslationKeys';
import langEn from './i18n/en.json';
import langFaFormal from './i18n/fa-formal.json';
import langFaInformal from './i18n/fa-informal.json';

type Props = {
  [key: string]: string | Props;
};

const translationLoaders: Record<string, () => { default: Props }> = {
  en: () => ({ default: langEn }),
  'fa-formal': () => ({ default: langFaFormal }),
  'fa-informal': () => ({ default: langFaInformal }),
};

// Helper function to get a nested value using dot notation
const getNestedValue = (obj: Props, key: string): string | undefined => {
  return key?.split('.').reduce((acc, part) => {
    if (acc && typeof acc === 'object') {
      return acc[part as keyof typeof acc];
    }
    return undefined;
  }, obj as any);
};



export const useTranslation = () => {
  const { language } = useLanguageContext();

  const t = (key: NestedKeyOf<TranslationKeys>): string => {
    const module = translationLoaders[language]?.();
    const dict = module?.default;

    if (!dict) return key;

    const translated = getNestedValue(dict, key);
    return translated ?? key;
  };

  const tString = (key: string): string => {
    const module = translationLoaders[language]?.();
    const dict = module?.default;

    if (!dict) return key;

    const translated = getNestedValue(dict, key);
    return translated ?? key;
  };

  return { t, tString, language };
};
