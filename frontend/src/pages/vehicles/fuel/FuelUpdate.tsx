import React, { useEffect } from 'react';
import { Button, Divider, Form, Space, Spin } from 'antd';
import { useNavigate, useParams } from 'react-router';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useNavigationBarContext } from '@components/navigation-bar/NavigationContext';
import { ArrowIcon } from '@assets/icons/ArrowIcon';
import { appRoute } from '@utils/appRouter';
import { useVehicleFuelById, useVehicleFuelUpdate } from '@services/fuelQuery';
import { VehicleFuelUpdate } from '@shared/dist';
import { showMessage } from '@utils/commonUtils';
import FuelFormItems from './FuelFormItems';
import FuelDeleteModal from './FuelDeleteModal';
import dayjs from 'dayjs';

const FuelUpdate: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { t, language } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { setNavigationVisible } = useNavigationBarContext();
  const [form] = Form.useForm<VehicleFuelUpdate>();

  // query
  const { data: dataSource, isFetching } = useVehicleFuelById(true, id!);
  const { mutate: update, isPending: isPendingUpdate } = useVehicleFuelUpdate();

  // Effect
  useEffect(() => {
    setTitle(t('vehicleFuelUpdate.title'));
    setNavigationVisible(false);

    return () => setNavigationVisible(true);
  }, []);

  useEffect(() => {
    if (dataSource?.success) {
      form.setFieldsValue({
        ...dataSource.data,
        // Ant Design's DatePicker works with Dayjs values, while the shared DTO types the date as Date.
        dateTime: dayjs(dataSource.data?.dateTime) as unknown as Date,
      });
    }
  }, [dataSource]);

  useEffect(() => {
    setTitle(t('vehicleFuelUpdate.title'));

    setLeftButtons(
      <Button
        type='link'
        onClick={() => navigate(appRoute.tab.timeline)}
        icon={<ArrowIcon rotate={language == 'en' ? 180 : 0} />}
      />
    );

    setRightButtons(<></>);
  }, []);

  const handleSave = () => {
    form
      .validateFields()
      .then(values => {
        if (id) {
          update(
            { ...values, id },
            {
              onSettled(response) {
                showMessage({ content: t('message.toastEdit'), status: 'success' });
                navigate(appRoute.tab.timeline);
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
    <Spin spinning={isFetching}>
      <Form
        form={form}
        layout='horizontal'
        requiredMark={false}
        labelCol={{ xs: { span: 6 }, sm: { span: 6 } }}
        wrapperCol={{ xs: { span: 18 }, sm: { span: 18 } }}
      >
        <FuelFormItems
          editMode
          form={form}
        />

        <Button
          block
          type='primary'
          loading={isPendingUpdate}
          onClick={handleSave}
        >
          {t('message.save')}
        </Button>
      </Form>

      <Divider orientation='horizontal'>{t('vehicleUpdate.actionSection')}</Divider>

      <Space
        orientation='vertical'
        style={{ width: '100%' }}
      >
        <FuelDeleteModal id={id!} />
      </Space>
    </Spin>
  );
};

export default FuelUpdate;
