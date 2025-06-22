import React, { useState } from 'react';
import { Button, Popup, Space } from 'antd-mobile';
import { useLanguageContext } from '@components/language-switcher/LanguageProvider';
import { DotsIcon } from '@assets/icons/DotsIcon';
import { ThemeSwitcher } from '@components/theme/ThemeSwitcher';

export const Menu: React.FC = () => {
  const { language } = useLanguageContext();
  const [visible, setVisible] = useState(false);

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
          <Button>Menu 1</Button>
          <Button>Menu 2</Button>
          <Button>Menu 3</Button>
          <Button>Menu 4</Button>
        </Space>
      </Popup>
    </>
  );
};
