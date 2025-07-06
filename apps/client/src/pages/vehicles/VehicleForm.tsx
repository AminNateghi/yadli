import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Button, Form, Input, TextArea, Toast } from 'antd-mobile';
import { Menu } from '@components/menu/Menu';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useVehicleCreate, useVehicleDetails, useVehicleUpdate } from '@services/vehicle/vehicleQuery';
import { AddIcon } from '@assets/icons/AddIcon';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { IVehicle } from '../../../../domain/src';
import appRoute from '@utils/app-router';

const VehicleForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const isEditMode = !!id;
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const [form] = Form.useForm<IVehicle>();

  // queries
  const { mutate: create, isPending: isPendingCreate } = useVehicleCreate();
  const { mutate: update, isPending: isPendingUpdate } = useVehicleUpdate();
  const { data, isFetching } = useVehicleDetails(isEditMode, id!);

  useEffect(() => {
    setTitle(isEditMode ? t('vehicleCreate.title') : t('vehicleCreate.title'));
    setLeftButtons(<Menu />);
    setRightButtons(
      <Button
        fill='none'
        loading={isPendingCreate || isFetching || isPendingUpdate}
        onClick={() => handleSave()}
      >
        <AddIcon />
      </Button>
    );
  }, [isEditMode]);

  useEffect(() => {
    if (isEditMode && data) {
      form.setFieldsValue(data);
    }
  }, [isEditMode, form, data]);

  // methods
  const handleSave = () => {
    const values = form.getFieldsValue();

    if (isEditMode && id) {
      update(values, {
        onSettled(data) {
          if (data == 200) {
            Toast.show({ content: t('vehicleUpdate.toastSuccess'), maskClassName: 'toast-green' });
            navigate(appRoute.tab.vehicle);
          } else {
            Toast.show({ content: t('vehicleUpdate.toastError'), maskClassName: 'toast-red' });
          }
        },
      });
    } else {
      create(values, {
        onSettled(data) {
          if (data == 200) {
            Toast.show({ content: t('vehicleCreate.toastSuccess'), maskClassName: 'toast-green' });
            navigate(appRoute.tab.vehicle);
          } else {
            Toast.show({ content: t('vehicleCreate.toastError'), maskClassName: 'toast-red' });
          }
        },
      });
    }
  };

  const handleClick = (id: string) => {
    console.log(id);
  };

  return (
    <Form
      form={form}
      layout='horizontal'
      mode='card'
      requiredMarkStyle='none'
    >
      <Form.Header>فرم هدر</Form.Header>
      <Form.Item
        name='name'
        label={t('vehicleForm.name')}
        rules={[{ required: true, message: 'Required!' }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name='brandName'
        label={t('vehicleForm.brandName')}
        rules={[{ required: true, message: 'Required!' }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name='modelName'
        label={t('vehicleForm.modelName')}
        rules={[{ required: true, message: 'Required!' }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name='year'
        label={t('vehicleForm.year')}
        rules={[{ required: true, message: 'Required!' }]}
      >
        <Input
          type='number'
          maxLength={4}
          minLength={4}
        />
      </Form.Item>
      <Form.Item
        name='fuelType'
        label={t('vehicleForm.fuelType')}
        rules={[{ required: true, message: 'Required!' }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name='tankCapacity'
        label={t('vehicleForm.tankCapacity')}
        rules={[{ required: true, message: 'Required!' }]}
      >
        <Input type='number' />
      </Form.Item>

      <Form.Header>{t('vehicleForm.optional')}</Form.Header>
      <Form.Item
        name='licenseNo'
        label={t('vehicleForm.licenseNo')}
        rules={[{ required: true, message: 'Required!' }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name='vin'
        label={t('vehicleForm.vin')}
        rules={[{ required: true, message: 'Required!' }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name='note'
        label={t('vehicleForm.note')}
        rules={[{ required: true, message: 'Required!' }]}
      >
        <TextArea rows={2} />
      </Form.Item>
    </Form>
  );
};

export default VehicleForm;
