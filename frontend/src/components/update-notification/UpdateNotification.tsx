import React, { useEffect } from 'react';
import { Button, notification } from 'antd';
import { useTranslation } from '@components/language-switcher/useTranslation';

const UpdateNotification: React.FC = () => {
  const { t } = useTranslation();
  const [notify, contextHolder] = notification.useNotification();

  useEffect(() => {
    import('./../../utils/versionCheck').then(({ initVersionCheck }) => {
      initVersionCheck(openNotification);
    });

    return () => {};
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
      message: t('updateApplication.title'),
      description: t('updateApplication.message'),
      onClose: () => handleReload(),
      btn: (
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
