import { useTranslation } from '@components/language-switcher/useTranslation';
import { useReminderContext } from '@pages/reminder/ReminderContext';
import { useReminders } from '@services/reminderQuery';
import { ExpenseType } from '@shared/dist';
import { expenseNeedToCheck } from '@utils/optionsItemsUtils';
import { Alert, Checkbox, Form, Space } from 'antd';
import { useEffect, useState } from 'react';

interface Props {
  expenseType: ExpenseType;
}

const ExpenseReminderCheckbox: React.FC<Props> = ({ expenseType }) => {
  const { t } = useTranslation();
  const { setNeedReminder } = useReminderContext();
  const [showReminder, setShowReminder] = useState<boolean>(false);

  // Query
  const { data: dataReminder } = useReminders(true);

  useEffect(() => {
    if (expenseType && expenseNeedToCheck.includes(expenseType)) {
      const reminder = dataReminder?.data?.find(r => r.expenseType == expenseType);
      if (reminder) setShowReminder(false);
      else setShowReminder(true);
    } else {
      setShowReminder(false);
    }
  }, [expenseType]);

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
              description={t('reminderForm.reminderDescriptionForExpense')}
              type='warning'
            ></Alert>
          </Space>
        </Form.Item>
      )}
    </>
  );
};

export default ExpenseReminderCheckbox;
