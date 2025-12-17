import React, { useState } from 'react';
import { Button, Divider, Drawer, Space } from 'antd';
import { DotsIcon } from '@assets/icons/DotsIcon';
import { ThemeSwitcher } from '@components/theme-switcher/ThemeSwitcher';
import { useNavigate } from 'react-router';
import { LanguageSwitcher } from '@components/language-switcher/LanguageSwitcher';
import { appRoute } from '@utils/appRouter';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { logout } from '@utils/authUtils';

export const Menu: React.FC = () => {
  const { t, language } = useTranslation();
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();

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
        <DotsIcon />
      </Button>

      <Drawer
        open={visible}
        placement={language == 'en' ? 'left' : 'right'}
        closable
        onClose={() => setVisible(false)}
      >
        <Space
          direction='vertical'
          style={{ width: '100%' }}
        >
          <Button
            type='text'
            onClick={() => handleNavigate(appRoute.page.vehicles)}
          >
            {t('menu.vehicleManagement')}
          </Button>
          <Button
            type='text'
            onClick={() => handleNavigate(appRoute.page.reminders)}
          >
            {t('menu.reminders')}
          </Button>
          <Divider style={{ margin: 0 }} />
          <ThemeSwitcher />
          <LanguageSwitcher type='text' />
          <Divider style={{ margin: 0 }} />
          <Button
            type='text'
            variant='link'
            color='red'
            onClick={handleExit}
          >
            {t('menu.signOut')}
          </Button>
        </Space>
      </Drawer>
    </>
  );
};
