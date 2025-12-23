import React from 'react';
import { Result } from 'antd';
import { useTranslation } from '@components/language-switcher/useTranslation';

const EmptyNotification: React.FC = () => {
  const { t } = useTranslation();

  return (
    <Result
      status='404'
      subTitle={t('notifications.emptyMessage')}
    />
  );
};

export default EmptyNotification;
