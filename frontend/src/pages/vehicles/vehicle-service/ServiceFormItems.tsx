import React from 'react';
import { DatePicker, Form, FormInstance, Input, InputNumber, Select } from 'antd';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useVehicleLastOdometer } from '@services/history/historyQuery';
import { REGEX_SEPARATE_NUMBER, REGEX_SEPARATE_SIGN } from '@utils/_constant';
import { VehicleServiceDto } from '@shared/dist';
import PersianDatePicker from '@components/persian-datepicker/PersianDatePicker';

interface Props {
  editMode: boolean;
  form: FormInstance<VehicleServiceDto>;
}

const ServiceFormItems: React.FC<Props> = ({ form, editMode }) => {
  const { t, language } = useTranslation();

  // query
  const { data: dataLastOdometer } = useVehicleLastOdometer(true);

  const serviceTypeOptions = [
    { value: 'Engine', label: t(`serviceType.Engine`) },
    { value: 'Lubricants', label: t(`serviceType.Lubricants`) },
    { value: 'Body', label: t(`serviceType.Body`) },
    { value: 'SuspensionSystem', label: t(`serviceType.SuspensionSystem`) },
    { value: 'Battery', label: t(`serviceType.Battery`) },
    { value: 'CarWash', label: t(`serviceType.CarWash`) },
    { value: 'BreakSystem', label: t(`serviceType.BreakSystem`) },
    { value: 'Tires', label: t(`serviceType.Tires`) },
    { value: 'AirConditioning', label: t(`serviceType.AirConditioning`) },
    { value: 'Coolant', label: t(`serviceType.Coolant`) },
    { value: 'Repair', label: t(`serviceType.Repair`) },
    { value: 'Tuning', label: t(`serviceType.Tuning`) },
    { value: 'Other', label: t(`serviceType.Other`) },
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
        name={['service', 'type']}
        label={t('serviceForm.serviceType')}
        rules={[{ required: true, message: t('message.required') }]}
      >
        <Select
          placeholder={t('serviceForm.serviceTypePlaceholder')}
          options={serviceTypeOptions}
        />
      </Form.Item>

      <Form.Item
        label={t('serviceForm.price')}
        name={'price'}
        rules={[{ required: true, message: t('message.required') }]}
      >
        <InputNumber
          placeholder={t('serviceForm.pricePlaceholder')}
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

export default ServiceFormItems;
