import React from 'react';
import { DatePicker, Form, FormInstance, Input, InputNumber, Select } from 'antd';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useVehicleLastOdometer } from '@services/history/historyQuery';
import { REGEX_SEPARATE_NUMBER, REGEX_SEPARATE_SIGN } from '@utils/_constant';
import { VehicleExpenseForm } from '@shared/dist';
import PersianDatePicker from '@components/persian-datepicker/PersianDatePicker';

interface Props {
  editMode: boolean;
  form: FormInstance<VehicleExpenseForm>;
}

const ExpenseFormItems: React.FC<Props> = ({ form, editMode }) => {
  const { t, language } = useTranslation();

  // query
  const { data: dataLastOdometer } = useVehicleLastOdometer(true);

  const expenseTypeOptions = [
    { value: 'Fine', label: t(`expenseType.fine`) },
    { value: 'Reimbursement', label: t(`expenseType.reimbursement`) },
    { value: 'Insurances', label: t(`expenseType.insurances`) },
    { value: 'Parking', label: t(`expenseType.parking`) },
    { value: 'Tax', label: t(`expenseType.tax`) },
    { value: 'Tolls', label: t(`expenseType.tolls`) },
    { value: 'Registration', label: t(`expenseType.registration`) },
    { value: 'Other', label: t(`expenseType.other`) },
  ];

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
        extra={
          editMode
            ? ''
            : `${t('vehicle.lastOdometer')} ${dataLastOdometer?.toString().replace(REGEX_SEPARATE_NUMBER, ',')}`
        }
        rules={[{ required: true, message: t('message.required') }]}
      >
        <InputNumber
          placeholder={t('vehicle.odometerPlaceholder')}
          suffix={t('message.km')}
          min={editMode ? undefined : Number(dataLastOdometer) + 1}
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
          options={expenseTypeOptions}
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
    </>
  );
};

export default ExpenseFormItems;
