import React, { useState } from 'react';
import { DatePicker, Form, FormInstance, Input, InputNumber, Select } from 'antd';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { DATE_FORMAT, REGEX_SEPARATE_NUMBER, REGEX_SEPARATE_SIGN } from '@utils/_constant';
import { ExpenseType, VehicleExpenseForm } from '@shared/dist';
import { expenseTypeOptions } from '@utils/optionsItemsUtils';
import PersianDatePicker from '@components/persian-datepicker/PersianDatePicker';
import LastOdometer from '@components/last-odometer/lastOdometer';
import ExpenseReminderCheckbox from './ExpenseReminderCheckbox';

interface Props {
  editMode: boolean;
  form: FormInstance<VehicleExpenseForm>;
}

const ExpenseFormItems: React.FC<Props> = ({ form, editMode }) => {
  const { t, language } = useTranslation();
  const [expenseType, setExpenseType] = useState<ExpenseType>();

  return (
    <>
      {language == 'en' ? (
        <Form.Item
          label={t('vehicle.date')}
          name='dateTime'
          rules={[{ required: true, message: t('message.required') }]}
        >
          <DatePicker
            style={{ width: '100%' }}
            format={DATE_FORMAT}
            placeholder={t('vehicle.datePlaceholder')}
          />
        </Form.Item>
      ) : (
        <Form.Item
          label={t('vehicle.date')}
          name='dateTime'
          rules={[{ required: true, message: t('message.required') }]}
        >
          <PersianDatePicker onChange={value => form.setFieldValue('dateTime', value?.date.toISOString())} />
        </Form.Item>
      )}

      <Form.Item
        label={t('vehicle.odometer')}
        name='odometer'
        extra={<LastOdometer />}
        rules={[{ required: true, message: t('message.required') }]}
      >
        <InputNumber
          placeholder={t('vehicle.odometerPlaceholder')}
          suffix={t('message.km')}
          // min={editMode ? undefined : Number(dataLastOdometer) + 1}
          formatter={value => `${value}`.replace(REGEX_SEPARATE_NUMBER, ',')}
          parser={value => value?.replace(REGEX_SEPARATE_SIGN, '') as unknown as number}
          precision={0}
          style={{ width: '100%' }}
        />
      </Form.Item>

      <Form.Item
        name={['expense', 'type']}
        label={t('expenseForm.expenseType')}
        rules={[{ required: true, message: t('message.required') }]}
      >
        <Select
          placeholder={t('expenseForm.expenseTypePlaceholder')}
          options={expenseTypeOptions(t)}
          onChange={value => setExpenseType(value)}
        />
      </Form.Item>

      <Form.Item
        label={t('expenseForm.price')}
        name={'price'}
        rules={[{ required: true, message: t('message.required') }]}
      >
        <InputNumber
          placeholder={t('expenseForm.pricePlaceholder')}
          suffix={t('message.price')}
          precision={0}
          formatter={value => `${value}`.replace(REGEX_SEPARATE_NUMBER, ',')}
          parser={value => value?.replace(REGEX_SEPARATE_SIGN, '') as unknown as number}
          style={{ width: '100%' }}
        />
      </Form.Item>

      <Form.Item
        label={t('vehicle.place')}
        name={'place'}
      >
        <Input placeholder={t('vehicle.placePlaceholder')} />
      </Form.Item>

      <Form.Item
        label={t('vehicle.note')}
        name={'note'}
      >
        <Input.TextArea
          placeholder={t('vehicle.notePlaceholder')}
          rows={3}
        />
      </Form.Item>

      <ExpenseReminderCheckbox expenseType={expenseType!} />
    </>
  );
};

export default ExpenseFormItems;
