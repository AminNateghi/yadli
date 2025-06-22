import React, { useState } from 'react';
import { Button, Modal, Radio, Space } from 'antd-mobile';
import { THEME_MODE, useThemeContext } from './ThemeProvider';
import { useTranslation } from '@components/language-switcher/useTranslation';

export const ThemeSwitcher: React.FC = () => {
  const { t } = useTranslation();
  const { mode, setMode } = useThemeContext();
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <Button
        fill='none'
        onClick={() => setVisible(true)}
      >
        {t('theme.actionButton')}
      </Button>

      <Modal
        visible={visible}
        content={
          <Radio.Group
            defaultValue={mode}
            onChange={value => setMode(value as THEME_MODE)}
          >
            <Space direction='vertical'>
              <Radio value='light'>{t('theme.light')}</Radio>
              <Radio value='dark'>{t('theme.dark')}</Radio>
              <Radio value='auto'>{t('theme.auto')}</Radio>
            </Space>
          </Radio.Group>
        }
        closeOnAction
        onClose={() => setVisible(false)}
        actions={[
          {
            key: 'confirm',
            text: t('app.close'),
          },
        ]}
      />
    </div>
  );
};
