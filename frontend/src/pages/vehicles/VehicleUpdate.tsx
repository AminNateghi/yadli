import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Button, Divider, Flex, Form, Input, InputNumber, message, Select, Space, Typography } from 'antd';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useVehicleDetails, useVehicleUpdate } from '@services/vehicle/vehicleQuery';
import { useTranslation } from '@components/language-switcher/useTranslation';
import type { IVehicle } from '@shared/dist';
import { ArrowIcon } from '@assets/icons/ArrowIcon';
import { useNavigationBarContext } from '@components/navigation-bar/NavigationContext';
import { showMessage } from '@utils/commonUtils';
import { appRoute } from '@utils/appRouter';
import VehicleDelete from './VehicleDelete';
import VehicleDisabled from './VehicleDisabled';

const { TextArea } = Input;

const VehicleUpdate: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { t, tString } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { setNavigationVisible } = useNavigationBarContext();
  const [form] = Form.useForm<IVehicle>();

  // Queries
  const { mutate: update, isPending: isPendingUpdate } = useVehicleUpdate();
  const { data, isFetching } = useVehicleDetails(true, id || '');

  // Effect
  useEffect(() => {
    setNavigationVisible(false);

    return () => setNavigationVisible(true);
  }, []);

  useEffect(() => {
    setTitle(t('vehicleUpdate.title'));

    setLeftButtons(
      <Button
        type='link'
        onClick={() => navigate(appRoute.page.vehicles)}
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

  useEffect(() => {
    if (data) {
      form.setFieldsValue({
        name: data.name ?? '',
        brandName: data.brandName ?? '',
        modelName: data.modelName ?? '',
        fuelType: data.fuelType! ?? '',
        licenseNo: data.licenseNo ?? '',
        note: data.note ?? '',
        tankCapacity: data.tankCapacity,
        vin: data.vin ?? '',
        year: data.year ?? '',
      });
    }
  }, [form, data]);

  const handleSave = () => {
    form
      .validateFields()
      .then(values => {
        if (id) {
          // Update existing vehicle
          update(
            { ...values, id },
            {
              onSettled(response) {
                if (response === 200) {
                  showMessage({ content: t('vehicleUpdate.toastSuccess'), status: 'success' });
                  navigate(appRoute.page.vehicles);
                } else {
                  showMessage({ content: t('vehicleUpdate.toastError'), status: 'error' });
                }
              },
            }
          );
        }
      })
      .catch(() => {
        showMessage({ content: t('message.validationFailed'), status: 'warning' });
      })
      .finally(() => {
        window.setTimeout(() => {
          message.destroy();
        }, 3000);
      });
  };

  const fuelTypeOptions = [
    { value: 'Petrol', label: t(`fuelType.petrol`) },
    { value: 'Diesel', label: t(`fuelType.diesel`) },
    { value: 'Electric', label: t(`fuelType.electric`) },
    { value: 'Gaseous', label: t(`fuelType.gaseous`) },
    { value: 'Hybrid', label: t(`fuelType.hybrid`) },
    { value: 'Other', label: t(`fuelType.other`) },
  ];

  return (
    <>
      <Form
        form={form}
        layout='horizontal'
        requiredMark={false}
        labelCol={{ xs: { span: 6 }, sm: { span: 6 } }}
        wrapperCol={{ xs: { span: 18 }, sm: { span: 18 } }}
      >
        <Divider type='horizontal'>{t('vehicleForm.info')}</Divider>

        <Form.Item
          name='name'
          label={t('vehicleForm.name')}
          rules={[{ required: true, message: t('message.required') }]}
        >
          <Input placeholder={t('vehicleForm.namePlaceholder')} />
        </Form.Item>

        <Form.Item
          name='fuelType'
          label={t('vehicleForm.fuelType')}
          rules={[{ required: true, message: t('message.required') }]}
        >
          <Select
            value={tString(data?.fuelType || 'fuelType.other')}
            placeholder={t('vehicleForm.fuelTypePlaceholder')}
            options={fuelTypeOptions}
          />
        </Form.Item>

        <Form.Item
          name='tankCapacity'
          label={t('vehicleForm.tankCapacity')}
        >
          <InputNumber
            suffix={t('message.liter')}
            min={1}
            max={2000}
            step={1}
            style={{ width: 120 }}
          />
        </Form.Item>

        <Divider type='horizontal'>{t('vehicleForm.optional')}</Divider>

        <Form.Item
          name='licenseNo'
          label={t('vehicleForm.licenseNo')}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name='vin'
          label={t('vehicleForm.vin')}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name='note'
          label={t('vehicleForm.note')}
          initialValue={''}
        >
          <TextArea rows={3} />
        </Form.Item>
      </Form>

      <Divider type='horizontal'>{t('vehicleUpdate.actionSection')}</Divider>

      <Space
        direction='vertical'
        style={{ width: '100%' }}
      >
        <Flex
          align='center'
          justify='space-between'
        >
          <Typography.Text>اگر میخواید خودرو را حذف کنید</Typography.Text>
          {<VehicleDelete id={id!} />}
        </Flex>

        <Flex
          align='center'
          justify='space-between'
        >
          <Typography.Text>اگر میخواید خودرو را غیرفعال کنید</Typography.Text>
          {
            <VehicleDisabled
              id={id!}
              disabled={data?.disabled!}
            />
          }
        </Flex>
      </Space>
    </>
  );
};

export default VehicleUpdate;
