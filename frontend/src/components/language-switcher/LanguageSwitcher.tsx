import React, { useState } from 'react';
import { useTranslation } from './useTranslation';
import { useLanguageContext } from './LanguageProvider';
import { Button, Modal, Radio, Space } from 'antd';
import { LANGUAGE } from '@shared/dist';
import { EarthIcon } from '@assets/icons/EarthIcon';
import { useThemeContext } from '@components/theme-switcher/ThemeProvider';

interface Props {
  type: 'text' | 'icon';
}

export const LanguageSwitcher: React.FC<Props> = ({ type }) => {
  const { t } = useTranslation();
  const { language, setLanguage } = useLanguageContext();
  const { setFont } = useThemeContext();
  const [visible, setVisible] = useState(false);

  const handleClose = () => {
    setVisible(false);
    window.location.reload();
  };

  const handleChangeLanguage = (value: string) => {
    if (value == 'en') setFont('Segoe UI');
    else setFont('vazir');
    setLanguage(value as LANGUAGE);
  };

  return (
    <>
      <Button
        type='text'
        icon={type == 'text' ? <EarthIcon /> : null}
        onClick={() => setVisible(true)}
      >
        {type == 'icon' ? <EarthIcon /> : t('language.title')}
      </Button>

      <Modal
        open={visible}
        destroyOnHidden
        onCancel={handleClose}
        footer={<Button onClick={handleClose}>{t('message.close')}</Button>}
      >
        <Radio.Group
          defaultValue={language}
          onChange={ev => handleChangeLanguage(ev.target.value)}
        >
          <Space orientation='vertical'>
            <Radio value='fa-formal'>{t('language.faFormal')}</Radio>
            <Radio value='fa-informal'>{t('language.faInformal')}</Radio>
            <Radio value='en'>{t('language.enFormal')}</Radio>
          </Space>
        </Radio.Group>
      </Modal>
    </>
  );
};
