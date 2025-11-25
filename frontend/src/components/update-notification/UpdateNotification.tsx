import React, { useEffect } from 'react';
import { Button, notification, Space } from 'antd';

const UpdateNotification: React.FC = () => {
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
      message: 'Update Available',
      description: (
        <Space>
          <span>New app is available, Refresh or click to update.</span>
          <Button
            variant='solid'
            color='green'
            onClick={handleReload}
          >
            Update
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
