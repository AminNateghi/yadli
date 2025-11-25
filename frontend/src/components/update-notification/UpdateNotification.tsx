import React, { useEffect } from 'react';
import { Button, notification, Space } from 'antd';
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
      duration: 30,
      closable: false,
      showProgress: true,
      message: t('updateApplication.title'),
      description: (
        <Space>
          <span>{t('updateApplication.message')}</span>
          <Button
            variant='solid'
            color='green'
            onClick={handleReload}
          >
            {t('updateApplication.updateButton')}
          </Button>
        </Space>
      ),
      onClose: () => {
        handleReload();
      },
    });
  };

  return <div>{contextHolder}</div>;
};

export default UpdateNotification;
