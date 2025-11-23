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
    { value: 'Engine', label: t(`serviceType.engine`) },
    { value: 'Lubricants', label: t(`serviceType.lubricants`) },
    { value: 'Body', label: t(`serviceType.body`) },
    { value: 'SuspensionSystem', label: t(`serviceType.suspensionSystem`) },
    { value: 'Battery', label: t(`serviceType.battery`) },
    { value: 'CarWash', label: t(`serviceType.carWash`) },
    { value: 'BreakSystem', label: t(`serviceType.breakSystem`) },
    { value: 'Tires', label: t(`serviceType.tires`) },
    { value: 'AirConditioning', label: t(`serviceType.airConditioning`) },
    { value: 'Coolant', label: t(`serviceType.coolant`) },
    { value: 'Repair', label: t(`serviceType.repair`) },
    { value: 'Tuning', label: t(`serviceType.tuning`) },
    { value: 'Other', label: t(`serviceType.other`) },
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
