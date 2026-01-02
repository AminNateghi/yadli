import React, { useEffect } from 'react';
import { notification, Button } from 'antd';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { useTranslation } from '@components/language-switcher/useTranslation';

const UpdateNotification: React.FC = () => {
  const { t } = useTranslation();

  const {
    needRefresh: [needUpdate, setNeedUpdate],
    updateServiceWorker,
  } = useRegisterSW({
    onRegistered() {
      console.log('SW Registered: ');
    },
    onRegisterError(error) {
      console.log('SW registration error', error);
    },
    onNeedRefresh() {
      console.log('SW Need Update');
    },
    onOfflineReady() {
      console.log('SW Offline ready');
    },
    onRegisteredSW() {
      console.log('SW RegisteredSW!');
    },
  });

  if (!needUpdate) return null;

  useEffect(() => {
    if (needUpdate) {
      const key = `open${Date.now()}`;

      notification.open({
        key,
        type: 'success',
        duration: 30,
        closable: false,
        showProgress: true,
        message: t('updateApplication.title'),
        description: t('updateApplication.message'),
        onClose: () => setNeedUpdate(false),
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
  }, [needUpdate]);

  return null; // This component doesn't render HTML, it just manages the logic
};

export default UpdateNotification;
