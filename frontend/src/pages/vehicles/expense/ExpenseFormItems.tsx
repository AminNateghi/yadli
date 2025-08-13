import React, { useEffect, useState } from 'react';
import { ConfigProvider, DatePicker, Form, FormInstance, Input, InputNumber, Select } from 'antd';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useVehicleLastOdometer } from '@services/history/historyQuery';
import { REGEX_SEPARATE_NUMBER, REGEX_SEPARATE_SIGN } from '@utils/_constant';
import { VehicleExpenseRequest } from '@shared/dist';
import { DatePicker as DatePickerJalali, JalaliLocaleListener, useJalaliLocaleListener } from 'antd-jalali-fixed';
import fa_IR from 'antd/locale/fa_IR';
import dayjs, { Dayjs } from 'dayjs';
import { gregorianToJalali, jalaliToGregorian } from '@utils/jalaliUtils';

interface Props {
  form: FormInstance<VehicleExpenseRequest>;
}

const ExpenseFormItems: React.FC<Props> = ({ form }) => {
  const { t, language } = useTranslation();
  const [date, setDate] = useState<Dayjs>();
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

  useJalaliLocaleListener()

  useEffect(() => {
    console.log(date);
  }, [date]);

  const dj = form.getFieldValue('dateTime');
  useEffect(() => {
    if (dj) {
      console.log(dj);
      // const y = Number(String(dj).split('-')[0]);
      // const m = Number(String(dj).split('-')[1]);
      // const d = Number(String(dj).split('-')[2].substring(0, 2));

      // console.log(y, m, d);
      // const j = gregorianToJalali(y, m, d);

      const ddd = dayjs(dj);
      setDate(ddd);
      console.log(ddd.toISOString());

      // setDate(dj);
    }

    // return dayjs(`${y}-${m}-${d}`);
  }, [dj]);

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

            // onChange={value => {
            //   console.log(value);
            // }}
          />
        </Form.Item>
      ) : (
        <ConfigProvider locale={fa_IR}>
          <JalaliLocaleListener />
          <Form.Item
            label={t('vehicle.date')}
            // name='dateTime'
            rules={[{ required: true, message: t('message.required') }]}
          >
            <DatePickerJalali
              style={{ width: '100%' }}
              placeholder={t('vehicle.datePlaceholder')}
              value={date}
              // onChange={(value: any) => {
              //   console.log(dayjs(value));
              //   form.setFieldValue('dateTime', dayjs(value));
              // }}
            />
          </Form.Item>
        </ConfigProvider>
      )}

      <Form.Item
        label={t('vehicle.odometer')}
        name='odometer'
        extra={`${t('vehicle.lastOdometer')} ${dataLastOdometer?.toString().replace(REGEX_SEPARATE_NUMBER, ',')}`}
        rules={[{ required: true, message: t('message.required') }]}
      >
        <InputNumber
          placeholder={t('vehicle.odometerPlaceholder')}
          suffix={t('message.km')}
          min={Number(dataLastOdometer) + 1}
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
