import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Button, Divider, Form, Input, InputNumber, Modal, Radio, Space, message } from 'antd';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useVehicleCreate, useVehicleDetails, useVehicleUpdate } from '@services/vehicle/vehicleQuery';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { FuelType, IVehicle } from '../../../../domain/src';
import { TickIcon } from '@assets/icons/TickIcon';
import { ArrowIcon } from '@assets/icons/ArrowIcon';
import appRoute from '@utils/appRouter';
import { useNavigationBarContext } from '@components/navigation-bar/NavigationContext';

const { TextArea } = Input;

const VehicleForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const isEditMode = !!id;
  const navigate = useNavigate();
  const { t, tString } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { setNavigationVisible } = useNavigationBarContext();
  const [fuelTypeVisible, setFuelTypeVisible] = useState(false);
  const [selectedFuelType, setSelectedFuelType] = useState<{ type: FuelType; translate: string }>();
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
      if (data.fuelType) {
        setSelectedFuelType({
          type: data.fuelType,
          translate: `fuelType.${typeof data.fuelType as string}`,
        });
      } else {
        setSelectedFuelType({
          type: 'Other',
          translate: 'fuelType.other',
        });
      }
    } else {
      // Reset form fields if not in edit mode or data is not available
      form.resetFields();
      setSelectedFuelType({
        type: 'Petrol',
        translate: 'fuelType.petrol',
      });
    }
  }, [isEditMode, form, data]);

  // Handler for selecting fuel type from the modal
  const handleFuelType = (e: any) => {
    const value = e.target.value as FuelType; // Get the selected fuel type value
    setSelectedFuelType({
      type: value,
      translate: `fuelType.${value.toLowerCase()}`, // Update translation key
    });
    form.setFieldsValue({ fuelType: value }); // Set fuelType in the form
    setFuelTypeVisible(false); // Close the modal
  };

  // Handler for saving the vehicle form
  const handleSave = () => {
    form
      .validateFields()
      .then(values => {
        if (isEditMode && id) {
          // Update existing vehicle
          update(
            { ...values, id },
            {
              // Pass id for update operation
              onSettled(response) {
                if (response === 200) {
                  message.success({ content: t('vehicleUpdate.toastSuccess'), className: 'toast-green' }); // Ant Design message for success
                  navigate(appRoute.tab.vehicle);
                } else {
                  message.error({ content: t('vehicleUpdate.toastError'), className: 'toast-red' }); // Ant Design message for error
                }
              },
            }
          );
        } else {
          // Create new vehicle
          create(values, {
            onSettled(response) {
              if (response === 200) {
                message.success({ content: t('vehicleCreate.toastSuccess'), className: 'toast-green' }); // Ant Design message for success
                navigate(appRoute.tab.vehicle);
              } else {
                message.error({ content: t('vehicleCreate.toastError'), className: 'toast-red' }); // Ant Design message for error
              }
            },
          });
        }
      })
      .catch(info => {
        console.log('Validate Failed:', info);
        message.error(t('message.validationFailed'));
      });
  };

  const fuelTypeOptions = [
    { value: 'petrol', label: t(`fuelType.petrol`) },
    { value: 'diesel', label: t(`fuelType.diesel`) },
    { value: 'electric', label: t(`fuelType.electric`) },
    { value: 'gaseous', label: t(`fuelType.gaseous`) },
    { value: 'hybrid', label: t(`fuelType.hybrid`) },
    { value: 'other', label: t(`fuelType.other`) },
  ];

  return (
    <>
      <Form
        form={form}
        layout='horizontal'
        requiredMark={false}
        style={{ maxWidth: 600 }}
      >
        <Divider type='horizontal'>{t('vehicleForm.info')}</Divider>

        <Form.Item
          name='name'
          label={t('vehicleForm.name')}
          rules={[{ required: true, message: t('message.required') }]}
        >
          <Input placeholder={t('vehicleForm.namePlaceholder')} />
        </Form.Item>

        {/* Brand Name (commented out in original, keeping it commented)
        <Form.Item
          name='brandName'
          label={t('vehicleForm.brandName')}
          initialValue={''}
        >
          <Input placeholder={t('vehicleForm.brandNamePlaceholder')} />
        </Form.Item>
        */}

        <Form.Item
          name='modelName'
          label={t('vehicleForm.modelName')}
        >
          <Input placeholder={t('vehicleForm.modelNamePlaceholder')} />
        </Form.Item>

        <Form.Item
          name='year'
          label={t('vehicleForm.year')}
          rules={[
            {
              validator: (_, value) => {
                if (value && (String(value).length !== 4 || isNaN(Number(value)))) {
                  return Promise.reject(new Error(t('message.yearInvalid')));
                }
                return Promise.resolve();
              },
            },
          ]}
        >
          <InputNumber
            min={2000}
            max={new Date().getFullYear()}
            style={{ width: '100%' }}
            placeholder={t('vehicleForm.yearPlaceholder')}
          />
        </Form.Item>

        <Form.Item
          name='fuelType'
          label={t('vehicleForm.fuelType')}
          rules={[{ required: true, message: t('message.required') }]}
        >
          <Input
            readOnly
            value={tString(selectedFuelType?.translate || 'fuelType.other')}
            onClick={() => setFuelTypeVisible(true)}
            placeholder={t('vehicleForm.fuelTypePlaceholder')}
          />
        </Form.Item>

        <Form.Item
          name='tankCapacity'
          label={t('vehicleForm.tankCapacity')}
          rules={[{ type: 'number' }]}
        >
          <Space>
            <InputNumber
              min={10}
              max={200}
              step={1}
              style={{ width: '100px' }}
            />
            <small>{t('message.liter')}</small>
          </Space>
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
          <TextArea
            rows={3}
            autoSize={{ minRows: 2, maxRows: 5 }}
          />
        </Form.Item>
      </Form>

      <Modal
        title={t('vehicleForm.fuelType')}
        open={fuelTypeVisible}
        onCancel={() => setFuelTypeVisible(false)}
        destroyOnHidden
        centered
      >
        <Radio.Group
          onChange={handleFuelType}
          value={selectedFuelType?.type}
          style={{ width: '100%' }}
        >
          <Space
            direction='vertical'
            style={{ width: '100%' }}
          >
            {fuelTypeOptions.map(option => (
              <Radio
                key={option.value}
                value={option.value}
                style={{ padding: '8px 0', borderBottom: '1px solid #f0f0f0', width: '100%' }}
              >
                {option.label}
              </Radio>
            ))}
          </Space>
        </Radio.Group>
      </Modal>
    </>
  );
};

export default VehicleForm;
