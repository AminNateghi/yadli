import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Button, Divider, Flex, Form, Input, InputNumber, message, Select } from 'antd';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useVehicleCreate, useVehicleDetails, useVehicleUpdate } from '@services/vehicle/vehicleQuery';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { IVehicle } from '../../../../domain/src';
import { TickIcon } from '@assets/icons/TickIcon';
import { ArrowIcon } from '@assets/icons/ArrowIcon';
import { useNavigationBarContext } from '@components/navigation-bar/NavigationContext';
import { showMessage } from '@utils/commonUtils';
import VehicleDelete from './VehicleDelete';
import appRoute from '@utils/appRouter';

const { TextArea } = Input;

const VehicleForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const isEditMode = !!id;
  const navigate = useNavigate();
  const { t, tString } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { setNavigationVisible } = useNavigationBarContext();
  const [form] = Form.useForm<IVehicle>();

  // Queries
  const { mutate: create, isPending: isPendingCreate } = useVehicleCreate();
  const { mutate: update, isPending: isPendingUpdate } = useVehicleUpdate();
  const { data, isFetching } = useVehicleDetails(isEditMode, id || '');

  // Effect
  useEffect(() => {
    setNavigationVisible(false);

    return () => setNavigationVisible(true);
  }, []);

  useEffect(() => {
    setTitle(isEditMode ? t('vehicleUpdate.title') : t('vehicleCreate.title'));

    setRightButtons(
      <Button
        type='link'
        onClick={() => navigate(appRoute.page.vehicles)}
        icon={<ArrowIcon rotate={-90} />}
      />
    );

    setLeftButtons(
      <Button
        type='link'
        loading={isPendingCreate || isFetching || isPendingUpdate}
        onClick={handleSave}
        icon={<TickIcon />}
      />
    );
  }, [isEditMode, isPendingCreate, isFetching, isPendingUpdate]);

  useEffect(() => {
    if (isEditMode && data) {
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
    } else {
      form.resetFields();
    }
  }, [isEditMode, form, data]);

  const handleSave = () => {
    form
      .validateFields()
      .then(values => {
        if (isEditMode && id) {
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
        } else {
          // Create new vehicle
          create(values, {
            onSettled(response) {
              if (response === 200) {
                showMessage({ content: t('vehicleCreate.toastSuccess'), status: 'success' });
                navigate(appRoute.page.vehicles);
              } else {
                showMessage({ content: t('vehicleCreate.toastError'), status: 'error' });
              }
            },
          });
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
        labelAlign='right'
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
            min={5}
            max={500}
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

      <Flex justify='flex-end'>{isEditMode && <VehicleDelete id={id} />}</Flex>
    </>
  );
};

export default VehicleForm;
