import React from 'react';
import { Button, Result } from 'antd';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { appRoute } from '@utils/appRouter';
import { useNavigateFunction } from '@utils/navigationUtils';

const EmptyReminder: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigateFunction();

  const handleAdd = () => {
    navigate(appRoute.page.reminderCreate);
  };

  return (
    <Result
      status='404'
      subTitle={t('reminderForm.emptyCaption')}
      extra={
        <Button
          type='primary'
          onClick={handleAdd}
        >
          {t('reminderForm.buttonAdd')}
        </Button>
      }
    />
  );
};

export default EmptyReminder;
