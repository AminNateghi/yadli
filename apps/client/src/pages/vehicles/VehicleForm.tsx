import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Button, Form, Input, Modal, Radio, Space, message } from 'antd'; // Import Ant Design components
import InputNumber from 'antd/es/input-number'; // Specific import for InputNumber
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext'; // Assuming this path is correct
import { useVehicleCreate, useVehicleDetails, useVehicleUpdate } from '@services/vehicle/vehicleQuery'; // Assuming these paths are correct
import { useTranslation } from '@components/language-switcher/useTranslation'; // Assuming this path is correct
import { IVehicle } from '../../../../domain/src'; // Assuming this path is correct
import { TickIcon } from '@assets/icons/TickIcon'; // Assuming these are custom SVG icons
import { ArrowIcon } from '@assets/icons/ArrowIcon'; // Assuming these are custom SVG icons
import { FuelType } from '@prisma/client'; // Assuming FuelType enum is correctly imported
import appRoute from '@utils/app-router'; // Assuming this path is correct

const { TextArea } = Input; // Destructure TextArea from Ant Design Input

const VehicleForm: React.FC = () => {
  const { id } = useParams<{ id: string }>(); // Get ID from URL parameters
  const isEditMode = !!id; // Determine if it's edit mode based on ID presence
  const navigate = useNavigate(); // React Router navigate function
  const { t, tString } = useTranslation(); // Translation hooks
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext(); // Header bar context for dynamic buttons and title
  const [fuelTypeVisible, setFuelTypeVisible] = useState(false); // State to control fuel type selection modal visibility
  const [selectedFuelType, setSelectedFuelType] = useState<{ type: FuelType; translate: string }>(); // State to store selected fuel type
  const [form] = Form.useForm<IVehicle>(); // Ant Design Form instance

  // Queries for vehicle creation, update, and details
  const { mutate: create, isPending: isPendingCreate } = useVehicleCreate();
  const { mutate: update, isPending: isPendingUpdate } = useVehicleUpdate();
  const { data, isFetching } = useVehicleDetails(isEditMode, id || '');

  // Effect to set header bar title and buttons
  useEffect(() => {
    setTitle(isEditMode ? t('vehicleUpdate.title') : t('vehicleCreate.title'));

    // Set right button (back navigation)
    setRightButtons(
      <Button
        type='text' // Use 'text' type for a subtle button
        loading={isPendingCreate || isFetching || isPendingUpdate} // Show loading state
        onClick={() => navigate(appRoute.page.vehicles)} // Navigate back to vehicles list
        icon={<ArrowIcon rotate={-90} />} // Custom arrow icon
      />
    );

    // Set left button (save action)
    setLeftButtons(
      <Button
        type='text' // Use 'text' type for a subtle button
        loading={isPendingCreate || isFetching || isPendingUpdate} // Show loading state
        onClick={handleSave} // Call save handler on click
        icon={<TickIcon />} // Custom tick icon
      />
    );
  }, [
    isEditMode,
    isPendingCreate,
    isFetching,
    isPendingUpdate,
    navigate,
    setLeftButtons,
    setRightButtons,
    setTitle,
    t,
  ]);

  // Effect to populate form fields when in edit mode and data is available
  useEffect(() => {
    if (isEditMode && data) {
      form.setFieldsValue({
        name: data.name ?? '',
        brandName: data.brandName ?? '',
        modelName: data.modelName ?? '',
        fuelType: data.fuelType ?? FuelType.Petrol, // Default to Petrol if not set
        licenseNo: data.licenseNo ?? '',
        note: data.note ?? '',
        tankCapacity: data.tankCapacity ?? 50,
        vin: data.vin ?? '',
        year: data.year ?? '',
      });
      if (data.fuelType) {
        setSelectedFuelType({
          type: data.fuelType as FuelType,
          translate: `fuelType.${data.fuelType.toLowerCase()}`, // Ensure lowercase for translation key
        });
      } else {
        setSelectedFuelType({
          type: FuelType.Other,
          translate: 'fuelType.other',
        });
      }
    } else {
      form.resetFields(); // Reset form fields if not in edit mode or data is not available
      setSelectedFuelType({
        type: FuelType.Petrol, // Default selected fuel type for new forms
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
        console.log('Validate Failed:', info); // Log validation errors
        message.error(t('message.validationFailed')); // Show a generic validation error message
      });
  };

  // Define fuel type options for the radio group
  const fuelTypeOptions = [
    { value: FuelType.Petrol, label: t(`fuelType.petrol`) },
    { value: FuelType.Diesel, label: t(`fuelType.diesel`) },
    { value: FuelType.Electric, label: t(`fuelType.electric`) },
    { value: FuelType.Gaseous, label: t(`fuelType.gaseous`) },
    { value: FuelType.Hybrid, label: t(`fuelType.hybrid`) },
    { value: FuelType.Other, label: t(`fuelType.other`) },
  ];

  return (
    <>
      {/* Ant Design Form component */}
      <Form
        form={form}
        layout='horizontal' // Horizontal layout for labels and controls
        // Ant Design Form doesn't have a direct 'mode="card"' prop.
        // This styling can be achieved by wrapping Form.Item groups in Antd Card components
        // or by applying custom CSS to the form items themselves to mimic a card-like appearance.
        // For simplicity, we'll keep it as a standard form for now.
        requiredMark={false} // Hides the required mark, similar to requiredMarkStyle='none'
        style={{ padding: '16px' }} // Add some padding around the form
      >
        {/* Form section header */}
        <Form.Item
          label={
            <div style={{ fontWeight: 'bold', fontSize: '16px', marginBottom: '8px' }}>{t('vehicleForm.info')}</div>
          }
          colon={false}
          style={{ marginBottom: '24px' }}
        />

        <Form.Item
          name='name'
          label={t('vehicleForm.name')}
          rules={[{ required: true, message: t('message.required') }]}
        >
          <Input placeholder={t('vehicleForm.namePlaceholder')} /> {/* Placeholder for better UX */}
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
          {/* InputNumber is more suitable for year with min/max */}
          <InputNumber
            min={1900} // Example min year
            max={new Date().getFullYear() + 1} // Example max year (current year + 1)
            style={{ width: '100%' }} // Ensure it takes full width
            placeholder={t('vehicleForm.yearPlaceholder')}
          />
        </Form.Item>

        <Form.Item
          name='fuelType' // Bind this Form.Item to 'fuelType' in the form data
          label={t('vehicleForm.fuelType')}
          rules={[{ required: true, message: t('message.required') }]}
        >
          {/* Custom input that opens the fuel type selection modal */}
          <Input
            readOnly // Make it read-only as it's for display and opens a modal
            value={tString(selectedFuelType?.translate || 'fuelType.other')} // Display translated fuel type
            onClick={() => setFuelTypeVisible(true)} // Open modal on click
            placeholder={t('vehicleForm.fuelTypePlaceholder')}
          />
        </Form.Item>

        <Form.Item
          name='tankCapacity'
          label={t('vehicleForm.tankCapacity')}
          rules={[{ type: 'number' }]}
        >
          <Space>
            {/* InputNumber is better for tank capacity */}
            <InputNumber
              min={0} // Minimum tank capacity
              step={1} // Step by 1 liter
              style={{ width: '100px' }} // Adjust width as needed
              placeholder='50'
            />
            <small>{t('message.liter')}</small>
          </Space>
        </Form.Item>

        {/* Form section header for optional fields */}
        <Form.Item
          label={
            <div style={{ fontWeight: 'bold', fontSize: '16px', marginBottom: '8px', marginTop: '24px' }}>
              {t('vehicleForm.optional')}
            </div>
          }
          colon={false}
          style={{ marginBottom: '24px' }}
        />

        <Form.Item
          name='licenseNo'
          label={t('vehicleForm.licenseNo')}
        >
          <Input placeholder={t('vehicleForm.licenseNoPlaceholder')} />
        </Form.Item>

        <Form.Item
          name='vin'
          label={t('vehicleForm.vin')}
        >
          <Input placeholder={t('vehicleForm.vinPlaceholder')} />
        </Form.Item>

        <Form.Item
          name='note'
          label={t('vehicleForm.note')}
          initialValue={''}
        >
          <TextArea
            rows={3}
            placeholder={t('vehicleForm.notePlaceholder')}
            autoSize={{ minRows: 2, maxRows: 5 }}
          />
        </Form.Item>
      </Form>

      {/* Ant Design Modal for fuel type selection */}
      <Modal
        title={t('vehicleForm.fuelType')} // Modal title
        open={fuelTypeVisible} // Controls visibility
        onCancel={() => setFuelTypeVisible(false)} // Close modal on cancel
        footer={null} // No footer buttons, selection closes it
        destroyOnClose // Destroy content on close
        centered // Center the modal
      >
        {/* Radio.Group for single selection of fuel type */}
        <Radio.Group
          onChange={handleFuelType} // Handle selection change
          value={selectedFuelType?.type} // Current selected value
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
