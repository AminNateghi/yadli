import React from 'react';
import { Checkbox, DatePicker, Form, FormInstance, Input, InputNumber } from 'antd';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useVehicleLastOdometer } from '@services/history/historyQuery';
import { REGEX_SEPARATE_NUMBER, REGEX_SEPARATE_SIGN } from '@utils/_constant';
import { VehicleFuelForm } from '@shared/dist';
import { safeDivision } from '@utils/commonUtils';
import PersianDatePicker from '@components/persian-datepicker/PersianDatePicker';

interface Props {
  editMode: boolean;
  form: FormInstance<VehicleFuelForm>;
}

const FuelFormItems: React.FC<Props> = ({ form, editMode }) => {
  const { t, language } = useTranslation();

  // query
  const { data: dataLastOdometer } = useVehicleLastOdometer(true);

  const handleLitersChange = (liters: number | null) => {
    const pricePerLiter = form.getFieldValue(['fuel', 'price']);
    if (liters !== null && pricePerLiter !== undefined) {
      form.setFieldsValue({ price: liters * pricePerLiter });
    }
  };

  const handlePricePerLiterChange = (pricePerLiter: number | null) => {
    const liters = form.getFieldValue(['fuel', 'liters']);
    if (pricePerLiter !== null && liters !== undefined) {
      form.setFieldsValue({ price: pricePerLiter * liters });
    }
  };

  const handleTotalPriceChange = (priceTotal: number | null) => {
    const liters = form.getFieldValue(['fuel', 'liters']);
    const pricePerLiter = form.getFieldValue(['fuel', 'price']);

    if (priceTotal !== null) {
      if (liters !== undefined && liters !== 0) {
        form.setFieldsValue({ fuel: { price: Number(safeDivision(priceTotal, liters)) } });
      } else if (pricePerLiter !== undefined && pricePerLiter !== 0) {
        form.setFieldsValue({ fuel: { liters: Number(safeDivision(priceTotal, pricePerLiter)) } });
      }
    }
  };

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
            onChange={value => {
              console.log(value);
            }}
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
          // min={editMode ? undefined : Number(dataLastOdometer) + 1}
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
          onChange={handleLitersChange}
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
          onChange={handlePricePerLiterChange}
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
          onChange={handleTotalPriceChange}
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

export default FuelFormItems;
