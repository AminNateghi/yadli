import React, { useState } from 'react';
import { Button, Popup, Space } from 'antd-mobile';
import { useLanguageContext } from '@components/language-switcher/LanguageProvider';
import { DotsIcon } from '@assets/icons/DotsIcon';
import { ThemeSwitcher } from '@components/theme/ThemeSwitcher';
import { useNavigate } from 'react-router';
import appRoute from '@utils/app-router';
import { LanguageSwitcher } from '@components/language-switcher/LanguageSwitcher';

export const Menu: React.FC = () => {
  const { language } = useLanguageContext();
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();

  const handleNavigate = (path: string) => {
    setVisible(false);
    navigate(path);
  };

  return (
    <>
      <Button
        fill='none'
        onClick={() => setVisible(true)}
      >
        <DotsIcon />
      </Button>
      <Popup
        visible={visible}
        onMaskClick={() => setVisible(false)}
        position={language == 'en' ? 'left' : 'right'}
        bodyStyle={{ width: '100vw' }}
        showCloseButton
        onClose={() => setVisible(false)}
      >
        <Space direction='vertical'>
          <ThemeSwitcher />
          <LanguageSwitcher />
          <Button onClick={() => handleNavigate(appRoute.page.vehicles)}>مدیریت ماشین ها</Button>
          <Button>Menu 2</Button>
          <Button>Menu 3</Button>
          <Button>Menu 4</Button>
        </Space>
      </Popup>
    </>
  );
};
