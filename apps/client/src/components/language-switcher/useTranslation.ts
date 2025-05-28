import { useLanguageContext } from './LanguageProvider';

type Props = {
  [key: string]: string | Props;
};

const translationLoaders: Record<string, () => Promise<{ default: Props }>> = {
  en: () => import('./i18n/en.json'),
  fa: () => import('./i18n/fa.json'),
};

// Helper function to get a nested value using dot notation
const getNestedValue = (obj: Props, key: string): string | undefined => {
  return key.split('.').reduce((acc, part) => {
    if (acc && typeof acc === 'object') {
      return acc[part as keyof typeof acc];
    }
    return undefined;
  }, obj as any);
};

export const useTranslation = () => {
  const { language } = useLanguageContext();

  const t = async (key: string): Promise<string> => {
    const module = await translationLoaders[language]?.();
    const dict = module?.default;

    if (!dict) return key;

    const translated = getNestedValue(dict, key);
    return translated ?? key;
  };

  return { t, language };
};
