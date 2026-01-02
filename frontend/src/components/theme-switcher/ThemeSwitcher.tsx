import React, { useState } from 'react';
import { Button, Form, Modal, Radio, Slider, Space } from 'antd';
import { THEME_MODE, useThemeContext } from './ThemeProvider';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { ThemeIcon } from '@assets/icons/ThemeIcon';

export const ThemeSwitcher: React.FC = () => {
  const { t } = useTranslation();
  const { mode, setMode, fontSize, setFontSize } = useThemeContext();
  const [visible, setVisible] = useState(false);

  const handleThemeChange = (value: string) => {
    setMode(value as THEME_MODE);
  };

  const handleClose = () => {
    setVisible(false);
  };

  return (
    <div>
      <Button
        type='text'
        icon={<ThemeIcon />}
        onClick={() => setVisible(true)}
      >
        {t('theme.title')}
      </Button>

      <Modal
        title={t('theme.title')}
        open={visible}
        onCancel={handleClose}
        width={380}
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

        <Form.Item
          label={t('theme.fontSize')}
          style={{ marginTop: 10 }}
        >
          {/* <InputNumber
            min={10}
            max={28}
            defaultValue={fontSize}
            onChange={value => setFontSize(Number(value))}
          /> */}
          <Slider
            min={10}
            max={28}
            defaultValue={fontSize}
            onChange={value => setFontSize(Number(value))}
          />
        </Form.Item>
      </Modal>
    </div>
  );
};
