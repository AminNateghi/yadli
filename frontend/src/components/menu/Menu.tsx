import React, { useState } from 'react';
import { Button, Drawer, Space } from 'antd';
import { DotsIcon } from '@assets/icons/DotsIcon';
import { ThemeSwitcher } from '@components/theme-switcher/ThemeSwitcher';
import { useNavigate } from 'react-router';
import { LanguageSwitcher } from '@components/language-switcher/LanguageSwitcher';
import { appRoute } from '@utils/appRouter';

export const Menu: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();

  const handleNavigate = (path: string) => {
    setVisible(false);
    navigate(path);
  };

  return (
    <>
      <Button
        type='text'
        onClick={() => setVisible(true)}
      >
        <DotsIcon />
      </Button>

      <Drawer
        open={visible}
        closable
        onClose={() => setVisible(false)}
      >
        <Space direction='vertical'>
          <ThemeSwitcher />
          <LanguageSwitcher type='text' />
          <Button onClick={() => handleNavigate(appRoute.page.vehicles)}>مدیریت ماشین ها</Button>
          <Button>Menu 2</Button>
          <Button>Menu 3</Button>
          <Button>Menu 4</Button>
        </Space>
      </Drawer>
    </>
  );
};
