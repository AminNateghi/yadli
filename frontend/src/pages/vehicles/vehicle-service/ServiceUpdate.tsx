import React, { useEffect } from 'react';
import { Button, Divider, Form, Space, Spin } from 'antd';
import { useNavigate, useParams } from 'react-router';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useNavigationBarContext } from '@components/navigation-bar/NavigationContext';
import { ArrowIcon } from '@assets/icons/ArrowIcon';
import { appRoute } from '@utils/appRouter';
import { VehicleServiceDto } from '@shared/dist';
import { showMessage } from '@utils/commonUtils';
import { useVehicleContext } from '@components/select-vehicle/VehicleContext';
import { useVehicleServiceById, useVehicleServiceUpdate } from '@services/serviceQuery';
import EmptyParking from '../EmptyParking';
import ServiceFormItems from './ServiceFormItems';
import ServiceDeleteModal from './ServiceDeleteModal';
import dayjs from 'dayjs';

const ServiceUpdate: React.FC = () => {
  const navigate = useNavigate();
  const { t, language } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { emptyParking } = useVehicleContext();
  const { setNavigationVisible } = useNavigationBarContext();
  const { id } = useParams<{ id: string }>();

  const [form] = Form.useForm<VehicleServiceDto>();

  // query
  const { mutate: save, isPending } = useVehicleServiceUpdate();
  const { data: dataSource, isFetching } = useVehicleServiceById(true, id!);

  // Effect
  useEffect(() => {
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
    setTitle(t('serviceUpdate.title'));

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
        save(
          { ...values, id: dataSource?.data?.id },
          {
            onSuccess(res) {
              if (res.success) {
                showMessage({ content: t('message.toastSave'), status: 'success' });
                navigate(appRoute.tab.timeline);
              }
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
    <Spin spinning={isFetching}>
      <Form
        form={form}
        layout='horizontal'
        requiredMark={false}
        labelCol={{ xs: { span: 6 }, sm: { span: 6 } }}
        wrapperCol={{ xs: { span: 18 }, sm: { span: 18 } }}
      >
        {}
        <ServiceFormItems
          form={form}
          editMode={true}
        />

        <Button
          block
          type='primary'
          loading={isPending}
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
        <ServiceDeleteModal id={id!} />
      </Space>
    </Spin>
  );
};

export default ServiceUpdate;
