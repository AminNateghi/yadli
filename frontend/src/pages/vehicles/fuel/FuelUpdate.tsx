import React, { useEffect } from 'react';
import { Button, Form } from 'antd';
import { useNavigate, useParams } from 'react-router';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useNavigationBarContext } from '@components/navigation-bar/NavigationContext';
import { ArrowIcon } from '@assets/icons/ArrowIcon';
import { appRoute } from '@utils/appRouter';
import { useVehicleFuelById, useVehicleFuelUpdate } from '@services/fuel/fuelQuery';
import { FuelFormItems } from './FuelFormItems';
import { VehicleFuelUpdate } from '@shared/dist';
import { showMessage } from '@utils/commonUtils';

export const FuelUpdate: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { setNavigationVisible } = useNavigationBarContext();
  const isEditMode = !!id;
  const [form] = Form.useForm<VehicleFuelUpdate>();

  // query
  const { data: dataSource, isFetching } = useVehicleFuelById(isEditMode, id!);
  const { mutate: update, isPending: isPendingUpdate } = useVehicleFuelUpdate();

  // Effect
  useEffect(() => {
    setNavigationVisible(false);

    return () => setNavigationVisible(true);
  }, []);

  useEffect(() => {
    if (dataSource?.status == 200) {
      form.setFieldsValue({ ...dataSource.data });
    }
  }, [dataSource]);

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
        loading={isFetching || isPendingUpdate}
        onClick={handleSave}
      >
        {t('message.save')}
      </Button>
    );
  }, [isFetching, isPendingUpdate]);

  const handleSave = () => {
    form
      .validateFields()
      .then(values => {
        if (id) {
          update(
            { ...values, id },
            {
              onSettled(response) {
                showMessage({ content: t('message.toastSuccess'), status: 'success' });
                navigate(appRoute.page.vehicles);
              },
              onError() {
                showMessage({ content: t('message.toastError'), status: 'error' });
              },
            }
          );
        }
      })
      .catch(() => {
        showMessage({ content: t('message.validationFailed'), status: 'warning' });
      });
  };

  return (
    <>
      <Form
        form={form}
        layout='vertical'
        requiredMark={false}
      >
        <FuelFormItems />
      </Form>
    </>
  );
};
