import React, { useEffect } from 'react';
import { Button, Form } from 'antd';
import { useNavigate } from 'react-router';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useNavigationBarContext } from '@components/navigation-bar/NavigationContext';
import { ArrowIcon } from '@assets/icons/ArrowIcon';
import { appRoute } from '@utils/appRouter';
import { VehicleServiceDto } from '@shared/dist';
import { showMessage } from '@utils/commonUtils';
import { SelectVehicle } from '@components/select-vehicle/SelectVehicle';
import { useVehicleContext } from '@components/select-vehicle/VehicleContext';
import { useVehicleServiceCreate } from '@services/service/serviceQuery';
import { useReminderContext } from '@pages/reminder/ReminderContext';
import EmptyParking from '../EmptyParking';
import ServiceFormItems from './ServiceFormItems';
import { ReminderState } from '@pages/reminder/ReminderCreate';

const ServiceCreate: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { needReminder } = useReminderContext();
  const { emptyParking } = useVehicleContext();
  const { setNavigationVisible } = useNavigationBarContext();

  const [form] = Form.useForm<VehicleServiceDto>();

  // query
  const { mutate: save, isPending } = useVehicleServiceCreate();

  // Effect
  useEffect(() => {
    setTitle(t('serviceCreate.title'));

    setLeftButtons(
      <Button
        type='link'
        onClick={() => navigate(appRoute.tab.operation)}
        icon={<ArrowIcon />}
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
              console.log(needReminder);

              if (needReminder)
                navigate(appRoute.page.reminderCreate, {
                  state: { historyType: 'Service', serviceType: values.service.type } as ReminderState,
                });
              else navigate(appRoute.tab.operation);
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
        <ServiceFormItems
          form={form}
          editMode={false}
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

export default ServiceCreate;
