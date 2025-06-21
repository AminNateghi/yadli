import React, { useState } from 'react';
import { useTranslation } from './useTranslation';
import { LanguageContext, useLanguageContext } from './LanguageProvider';
import { Button, Modal, Picker, Radio, Space } from 'antd-mobile';
import { PickerColumn } from 'antd-mobile/es/components/picker-view';
import { LANGUAGE } from '../../../../domain/src';

export const LanguageSwitcher: React.FC = () => {
  const { t } = useTranslation();
  const { language, setLanguage } = useLanguageContext();
  const [visible, setVisible] = useState(false);

  const langList: PickerColumn[] = [
    [
      {
        label: 'فارسی (رسمی)',
        value: 'fa-formal',
      },
      {
        label: 'فارسی (خودمونی)',
        value: 'fa-informal',
      },
      {
        label: 'English',
        value: 'en',
      },
    ],
  ];

  return (
    <div>
      <Button fill='none' onClick={() => setVisible(true)}>{t('message.lang')}</Button>

      <Modal
        visible={visible}
        content={
          <Radio.Group
            defaultValue='fa-formal'
            onChange={value => setLanguage(value as LANGUAGE)}
          >
            <Space direction='vertical'>
              <Radio value='fa-formal'>فارسی (رسمی)</Radio>
              <Radio value='fa-informal'>فارسی (خودمونی)</Radio>
              <Radio value='en'>English</Radio>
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
