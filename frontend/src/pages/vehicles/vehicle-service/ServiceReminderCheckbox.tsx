import { useTranslation } from '@components/language-switcher/useTranslation';
import { useReminderContext } from '@pages/reminder/ReminderContext';
import { useReminders } from '@services/reminderQuery';
import { ServiceType } from '@shared/dist';
import { serviceNeedToCheck } from '@utils/optionsItemsUtils';
import { Alert, Checkbox, Form, Space } from 'antd';
import { useEffect, useState } from 'react';

interface Props {
  serviceType: ServiceType;
}

const ServiceReminderCheckbox: React.FC<Props> = ({ serviceType }) => {
  const { t } = useTranslation();
  const { setNeedReminder } = useReminderContext();
  const [showReminder, setShowReminder] = useState<boolean>(false);

  // Query
  const { data: dataReminder } = useReminders(true);

  useEffect(() => {
    setNeedReminder(false);
  }, []);

  useEffect(() => {
    if (serviceType && serviceNeedToCheck.includes(serviceType)) {
      const reminder = dataReminder?.data?.find(r => r.serviceType == serviceType);
      if (reminder) setShowReminder(false);
      else setShowReminder(true);
    } else {
      setShowReminder(false);
    }
  }, [serviceType]);

  return (
    <>
      {showReminder && (
        <Form.Item
          label={t('reminderForm.reminder')}
          valuePropName='checked'
        >
          <Space orientation='vertical'>
            <Checkbox onChange={value => setNeedReminder(value.target.checked)}>
              {t('reminderForm.needReminder')}
            </Checkbox>
            <Alert
              description={t('reminderForm.reminderDescriptionForService')}
              type='warning'
            ></Alert>
          </Space>
        </Form.Item>
      )}
    </>
  );
};

export default ServiceReminderCheckbox;
