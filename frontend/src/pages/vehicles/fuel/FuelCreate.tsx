import React, { useEffect } from 'react';
import { Button, Form } from 'antd';
import { useNavigate } from 'react-router';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useNavigationBarContext } from '@components/navigation-bar/NavigationContext';
import { ArrowIcon } from '@assets/icons/ArrowIcon';
import { appRoute } from '@utils/appRouter';
import { useVehicleFuelCreate } from '@services/fuelQuery';
import { VehicleFuelCreate } from '@shared/dist';
import { showMessage } from '@utils/commonUtils';
import { SelectVehicle } from '@components/select-vehicle/SelectVehicle';
import { useVehicleContext } from '@components/select-vehicle/VehicleContext';
import FuelFormItems from './FuelFormItems';
import EmptyParking from '../EmptyParking';

const FuelCreate: React.FC = () => {
  const navigate = useNavigate();
  const { t, language } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { emptyParking } = useVehicleContext();
  const { setNavigationVisible } = useNavigationBarContext();

  const [form] = Form.useForm<VehicleFuelCreate>();

  // query
  const { mutate: save, isPending } = useVehicleFuelCreate();

  // Effect
  useEffect(() => {
    setTitle(t('vehicleFuelCreate.title'));

    setLeftButtons(
      <Button
        type='link'
        onClick={() => navigate(appRoute.tab.operation)}
        icon={<ArrowIcon rotate={language == 'en' ? 180 : 0} />}
      />
    );
    setRightButtons(<></>);

    setNavigationVisible(false);

    return () => setNavigationVisible(true);
  }, []);

  const handleSave = () => {
    form
      .validateFields()
      .then(values => {
        save(
          { ...values },
          {
            onSettled() {
              showMessage({ content: t('message.toastSave'), status: 'success' });
              navigate(appRoute.tab.operation);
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

  if (emptyParking) {
    return <EmptyParking />;
  }

  return (
    <>
      <SelectVehicle />

      <Form
        form={form}
        layout='horizontal'
        requiredMark={false}
        labelCol={{ xs: { span: 6 }, sm: { span: 6 } }}
        wrapperCol={{ xs: { span: 18 }, sm: { span: 18 } }}
        onFinish={handleSave}
      >
        <FuelFormItems
          editMode={false}
          form={form}
        />

        <Button
          htmlType='submit'
          block
          type='primary'
          loading={isPending}
        >
          {t('message.save')}
        </Button>
      </Form>
    </>
  );
};

export default FuelCreate;
