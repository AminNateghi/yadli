import { message } from 'antd';
import { REGEX_SEPARATE_NUMBER } from './_constant';
import { NestedKeyOf, TranslationKeys } from '@components/language-switcher/TranslationKeys';
import { FONT_NAME_KEY } from '@components/theme-switcher/ThemeProvider';

type TranslationFunction = (key: NestedKeyOf<TranslationKeys>) => string;

interface MessageResponse {
  status: 'info' | 'success' | 'error' | 'warning' | 'loading';
  content: string;
}

export const showMessage = (dataSource: MessageResponse) => {
  let duration = 3;
  if (dataSource.status === 'success') {
    duration = 3;
  } else if (dataSource.status === 'error') {
    duration = 10;
  } else if (dataSource.status === 'info') {
    duration = 4;
  } else if (dataSource.status === 'warning') {
    duration = 6;
  }

  const storageFontName = localStorage.getItem(FONT_NAME_KEY);
  const key = 'messageKey';
  message.open({
    key: key,
    type: dataSource.status,
    content: dataSource.content,
    duration: duration ?? 3,
    onClick: () => message.destroy(key),
    style: {
      fontFamily: storageFontName!,
      fontSize: 12,
    },
  });
};

// Utility to safely handle division by zero
export const safeDivision = (numerator: number | undefined, denominator: number | undefined) => {
  if (numerator === undefined || denominator === undefined || denominator === 0) {
    return undefined;
  }
  return (numerator / denominator).toFixed(0);
};

export const separateNumber = (value?: number): string => {
  return value ? value.toString().replace(REGEX_SEPARATE_NUMBER, ',') : '';
};

export const fieldAsMoney = (value: number | undefined, t: TranslationFunction): string => {
  return value ? value.toString().replace(REGEX_SEPARATE_NUMBER, ',') + ' ' + t('message.price') : '';
};

export const fieldAsDistance = (value: number | undefined, t: TranslationFunction): string => {
  return value ? value.toString().replace(REGEX_SEPARATE_NUMBER, ',') + ' ' + t('message.km') : '';
};

export const fieldAsLiter = (value: number | undefined, t: TranslationFunction): string => {
  return value ? value.toString().replace(REGEX_SEPARATE_NUMBER, ',') + ' ' + t('message.liter') : '';
};

export const fieldAsDays = (value: number | undefined, t: TranslationFunction): string => {
  return value ? value.toString().replace(REGEX_SEPARATE_NUMBER, ',') + ' ' + t('message.days') : '';
};
