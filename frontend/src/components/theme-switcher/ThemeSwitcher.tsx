import React, { useState } from 'react';
import { Button, Modal, Radio, Space } from 'antd';
import { THEME_MODE, useThemeContext } from './ThemeProvider';
import { useTranslation } from '@components/language-switcher/useTranslation';

export const ThemeSwitcher: React.FC = () => {
  const { t } = useTranslation();
  const { mode, setMode } = useThemeContext();
  const [visible, setVisible] = useState(false);

  const handleThemeChange = (value: string) => {
    console.log(value);
    setMode(value as THEME_MODE);
  };

  const handleClose = () => {
    setVisible(false);
  };

  return (
    <div>
      <Button
        type='text'
        onClick={() => setVisible(true)}
      >
        {t('theme.title')}
      </Button>

      <Modal
        title={t('theme.title')}
        open={visible}
        onCancel={handleClose}
        footer={
          <Button
            key='close'
            onClick={handleClose}
          >
            {t('message.close')}
          </Button>
        }
        destroyOnHidden
      >
        <Radio.Group
          onChange={ev => handleThemeChange(ev.target.value)}
          value={mode}
        >
          <Space
            direction='vertical'
            style={{ width: '100%' }}
          >
            <Radio value='light'>{t('theme.light')}</Radio>
            <Radio value='dark'>{t('theme.dark')}</Radio>
            <Radio value='auto'>{t('theme.auto')}</Radio>
          </Space>
        </Radio.Group>
      </Modal>
    </div>
  );
};
