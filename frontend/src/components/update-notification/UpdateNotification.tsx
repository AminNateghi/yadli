import React, { useEffect, useRef } from 'react';
import { Button, notification } from 'antd';
import { useTranslation } from '@components/language-switcher/useTranslation';

const UpdateNotification: React.FC = () => {
  const { t } = useTranslation();
  const [notify, contextHolder] = notification.useNotification();
  const cleanupRef = useRef<(() => void) | void>(undefined);

  useEffect(() => {
    let isMounted = true;

    const loadVersionCheck = async () => {
      const { initVersionCheck } = await import('./../../utils/versionCheck');

      // Only start the check if the component is still mounted
      if (isMounted) {
        cleanupRef.current = initVersionCheck(openNotification);
      }
    };

    loadVersionCheck();

    // Cleanup function when component unmounts
    return () => {
      isMounted = false;
      if (cleanupRef.current) {
        cleanupRef.current();
      }
    };
  }, []);

  const handleReload = () => {
    window.location.reload();
  };

  const openNotification = () => {
    notify.open({
      type: 'success',
      duration: 20,
      closable: false,
      showProgress: true,
      title: t('updateApplication.title'),
      description: t('updateApplication.message'),
      onClose: () => handleReload(),
      actions: (
        <Button
          type='primary'
          onClick={() => handleReload()}
        >
          {t('updateApplication.updateButton')}
        </Button>
      ),
    });
  };

  return <div>{contextHolder}</div>;
};

export default UpdateNotification;
