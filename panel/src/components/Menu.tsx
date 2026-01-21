import React, { useState } from 'react';
import { Button, Divider, Drawer, Space } from 'antd';
import { useNavigateFunction } from '@utils/navigationUtils';
import { logout } from '@utils/authUtils';
import { appRoute } from '@utils/appRouter';

export const Menu: React.FC = () => {
  const navigate = useNavigateFunction();
  const [visible, setVisible] = useState(false);

  const handleNavigate = (path: string) => {
    setVisible(false);
    navigate(path);
  };

  const handleExit = () => {
    logout();
  };

  return (
    <>
      <Button
        type='text'
        onClick={() => setVisible(true)}
      >
        |||
      </Button>

      <Drawer
        open={visible}
        title={'Yadli Panel'}
        placement={'left'}
        closable
        onClose={() => setVisible(false)}
      >
        <Space
          orientation='vertical'
          style={{ width: '100%' }}
        >
          <Button
            type='text'
            onClick={() => handleNavigate(appRoute.page.dashboard)}
          >
            Dashboard
          </Button>
          <Divider style={{ margin: 0 }} />

          <Button
            type='text'
            onClick={() => handleNavigate(appRoute.page.users)}
          >
            Users
          </Button>
          <Button
            type='text'
            onClick={() => handleNavigate(appRoute.page.feedbacks)}
          >
            Feedbacks
          </Button>

          <Divider style={{ margin: 0 }} />
          <Button
            type='text'
            variant='link'
            color='red'
            onClick={handleExit}
          >
            Logout
          </Button>
        </Space>
      </Drawer>
    </>
  );
};
