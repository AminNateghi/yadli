import React, { useEffect } from 'react';
import { notification, Button } from 'antd';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { useTranslation } from '@components/language-switcher/useTranslation';

const UpdateNotification: React.FC = () => {
  const { t } = useTranslation();

  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW();

  useEffect(() => {
    if (needRefresh) {
      const key = `open${Date.now()}`;

      notification.open({
        key,
        type: 'success',
        duration: 30,
        closable: false,
        showProgress: true,
        message: t('updateApplication.title'),
        description: t('updateApplication.message'),
        onClose: () => setNeedRefresh(false),
        btn: (
          <Button
            type='primary'
            onClick={() => {
              updateServiceWorker(true);
              notification.destroy(key);
            }}
          >
            {t('updateApplication.updateButton')}
          </Button>
        ),
      });
    }
  }, [needRefresh, updateServiceWorker, setNeedRefresh]);

  return null; // This component doesn't render HTML, it just manages the logic
};

export default UpdateNotification;
