import React, { useState } from 'react';
import { Button, Form, Modal, Radio, Select, Slider, Space, Typography } from 'antd';
import { FONT_NAME, THEME_MODE, useThemeContext } from './ThemeProvider';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { ThemeIcon } from '@assets/icons/ThemeIcon';

export const ThemeSwitcher: React.FC = () => {
  const { t, language } = useTranslation();
  const { mode, setMode, fontSize, setFontSize, font, setFont } = useThemeContext();
  const [visible, setVisible] = useState(false);

  const handleThemeChange = (value: string) => {
    setMode(value as THEME_MODE);
  };

  const handleClose = () => {
    setVisible(false);
  };

  const handleChangeFont = (value: string) => {
    setFont(value as FONT_NAME);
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
            orientation='vertical'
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
          <Slider
            min={10}
            max={28}
            defaultValue={fontSize}
            onChange={value => setFontSize(Number(value))}
          />
        </Form.Item>

        {language != 'en' && (
          <>
            <Form.Item label={t('theme.font')}>
              <Select
                defaultValue={font}
                options={[
                  { value: 'Segoe UI', label: 'پیش‌فرض دستگاه' },
                  { value: 'yekan', label: 'یکان' },
                  { value: 'bakh', label: 'باخ' },
                  { value: 'vazir', label: 'وزیر' },
                  { value: 'samin', label: 'سمین' },
                  { value: 'iransans', label: 'ایران سنس' },
                  { value: 'shabnam', label: 'شبنم' },
                  { value: 'kahroba', label: 'کهربا' },
                ]}
                onChange={value => handleChangeFont(value)}
              />
            </Form.Item>
            <Space
              align='center'
              orientation='vertical'
              style={{ justifyContent: 'center', width: '100%', padding: 10, borderRadius: 8 }}
            >
              <Typography.Text>عیبی نداره اگه حالت خوب نیست! (چ‌گ‌پ‌ژ)</Typography.Text>
              <Typography.Text>اعداد به انگلیسی: 1234567890</Typography.Text>
              <Typography.Text>اعداد به فارسی: ۱۲۳۴۵۶۷۸۹۰</Typography.Text>
            </Space>
          </>
        )}
      </Modal>
    </div>
  );
};
