import React, { Dispatch, SetStateAction } from 'react';
import { Checkbox, Form, Input, InputNumber } from 'antd';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useVehicleLastOdometer } from '@services/history/historyQuery';
import { REGEX_SEPARATE_NUMBER, REGEX_SEPARATE_SIGN } from '@utils/_constant';
import { inputFuelType } from './FuelCreate';

interface Props {
  setLastEditedField: Dispatch<SetStateAction<inputFuelType>>;
}

export const FuelFormItems: React.FC<Props> = ({ setLastEditedField }) => {
  const { t } = useTranslation();

  // query
  const { data: dataLastOdometer } = useVehicleLastOdometer(true);

  return (
    <>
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
        label={t('vehicle.liter')}
        name={['fuel', 'liters']}
        rules={[{ required: true, message: t('message.required') }]}
      >
        <InputNumber
          placeholder={t('vehicle.literPlaceholder')}
          suffix={t('message.liter')}
          precision={1}
          formatter={value => `${value}`.replace(REGEX_SEPARATE_NUMBER, ',')}
          parser={value => value?.replace(REGEX_SEPARATE_SIGN, '') as unknown as number}
          style={{ width: '100%' }}
          onChange={() => setLastEditedField('liters')}
        />
      </Form.Item>
      <Form.Item
        label={t('vehicle.price')}
        name={['fuel', 'price']}
        rules={[{ required: true, message: t('message.required') }]}
      >
        <InputNumber
          placeholder={t('vehicle.pricePlaceholder')}
          suffix={t('message.price')}
          precision={0}
          formatter={value => `${value}`.replace(REGEX_SEPARATE_NUMBER, ',')}
          parser={value => value?.replace(REGEX_SEPARATE_SIGN, '') as unknown as number}
          style={{ width: '100%' }}
          onChange={() => setLastEditedField('pricePerLiters')}
        />
      </Form.Item>
      <Form.Item
        label={t('vehicle.totalPrice')}
        name={'price'}
        rules={[{ required: true, message: t('message.required') }]}
      >
        <InputNumber
          placeholder={t('vehicle.totalPricePlaceholder')}
          suffix={t('message.price')}
          precision={0}
          formatter={value => `${value}`.replace(REGEX_SEPARATE_NUMBER, ',')}
          parser={value => value?.replace(REGEX_SEPARATE_SIGN, '') as unknown as number}
          style={{ width: '100%' }}
          onChange={() => setLastEditedField('priceTotal')}
        />
      </Form.Item>
      <Form.Item
        label={t('vehicle.fullTank')}
        name={['fuel', 'fullTank']}
        valuePropName='checked'
      >
        <Checkbox style={{ width: '100%' }} />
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
