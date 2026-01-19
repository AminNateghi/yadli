import React from 'react';
import { Button, Result } from 'antd';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { appRoute } from '@utils/appRouter';
import { useNavigateFunction } from '@utils/navigationUtils';

const EmptyFeedback: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigateFunction();

  const handleAdd = () => {
    navigate(appRoute.page.feedbackCreate);
  };

  return (
    <Result
      status='404'
      subTitle={t('feedback.emptyCaption')}
      extra={
        <Button
          type='primary'
          onClick={handleAdd}
        >
          {t('feedback.newButton')}
        </Button>
      }
    />
  );
};

export default EmptyFeedback;
