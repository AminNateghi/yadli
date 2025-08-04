import React, { useEffect, useState } from 'react';
import { Button, Form } from 'antd';
import { useNavigate } from 'react-router';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useNavigationBarContext } from '@components/navigation-bar/NavigationContext';
import { ArrowIcon } from '@assets/icons/ArrowIcon';
import { appRoute } from '@utils/appRouter';
import { useVehicleFuelCreate } from '@services/fuel/fuelQuery';
import { VehicleFuelCreate } from '@shared/dist';
import { safeDivision, showMessage } from '@utils/commonUtils';
import { FuelFormItems } from './FuelFormItems';
import { SelectVehicle } from '@components/select-vehicle/SelectVehicle';
import useDebounce from '@utils/useDebounce';

export type inputFuelType = 'liters' | 'pricePerLiters' | 'priceTotal' | null;

export const FuelCreate: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { setNavigationVisible } = useNavigationBarContext();

  const [form] = Form.useForm<VehicleFuelCreate>();

  // State to track the last edited field to avoid circular updates
  const [lastEditedField, setLastEditedField] = useState<inputFuelType>(null);

  const litersDebounced = useDebounce(form.getFieldValue(['fuel', 'liters']), 20);
  const pricePerLiterDebounced = useDebounce(form.getFieldValue(['fuel', 'price']), 30);
  const priceTotalDebounced = useDebounce(form.getFieldValue('price'), 40);

  // query
  const { mutate: save, isPending } = useVehicleFuelCreate();

  // Effect
  useEffect(() => {
    setNavigationVisible(false);

    return () => setNavigationVisible(true);
  }, []);

  useEffect(() => {
    setTitle(t('vehicleFuelCreate.title'));

    setLeftButtons(
      <Button
        type='link'
        onClick={() => navigate(appRoute.tab.timeline)}
        icon={<ArrowIcon rotate={90} />}
      />
    );

    setRightButtons(
      <Button
        type='primary'
        loading={isPending}
        onClick={handleSave}
      >
        {t('message.save')}
      </Button>
    );
  }, [isPending]);

  useEffect(() => {
    if (litersDebounced !== undefined && lastEditedField === 'liters') {
      const pricePerLiter = form.getFieldValue(['fuel', 'price']);
      if (pricePerLiter !== undefined) {
        form.setFieldValue('price', litersDebounced * pricePerLiter);
      }
    } else if (pricePerLiterDebounced !== undefined && lastEditedField === 'pricePerLiters') {
      const liters = form.getFieldValue(['fuel', 'liters']);
      if (liters !== undefined) {
        form.setFieldValue('price', pricePerLiterDebounced * liters);
      }
    } else if (priceTotalDebounced !== undefined && lastEditedField === 'priceTotal') {
      const liters = form.getFieldValue(['fuel', 'liters']);
      const pricePerLiter = form.getFieldValue(['fuel', 'price']);

      if (liters !== undefined) {
        form.setFieldValue(['fuel', 'price'], safeDivision(priceTotalDebounced, liters));
      } else if (pricePerLiter !== undefined) {
        form.setFieldValue(['fuel', 'liters'], safeDivision(priceTotalDebounced, pricePerLiter));
      }
    }
    setLastEditedField(null);
  }, [litersDebounced, pricePerLiterDebounced, priceTotalDebounced]);

  const handleSave = () => {
    form
      .validateFields()
      .then(values => {
        save(
          { ...values },
          {
            onSettled() {
              showMessage({ content: t('message.toastSuccess'), status: 'success' });
              navigate(appRoute.tab.timeline);
            },
            onError() {
              showMessage({ content: t('message.toastError'), status: 'error' });
            },
          }
        );
      })
      .catch(() => {
        showMessage({ content: t('message.validationFailed'), status: 'warning' });
      });
  };

  return (
    <>
      <SelectVehicle />

      <Form
        form={form}
        layout='horizontal'
        requiredMark={false}
        labelCol={{ xs: { span: 6 }, sm: { span: 6 } }}
        wrapperCol={{ xs: { span: 18 }, sm: { span: 18 } }}
      >
        <FuelFormItems setLastEditedField={setLastEditedField} />
      </Form>
    </>
  );
};
