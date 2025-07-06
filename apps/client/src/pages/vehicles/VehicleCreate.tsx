import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Button, Form, Input, TextArea, Toast } from 'antd-mobile';
import { Menu } from '@components/menu/Menu';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useVehicleCreate } from '@services/vehicle/vehicleQuery';
import { AddIcon } from '@assets/icons/AddIcon';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { IVehicle } from '../../../../domain/src';
import appRoute from '@utils/app-router';

const VehicleCreate: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const [form] = Form.useForm<IVehicle>();

  // queries
  const { mutate: save, isPending } = useVehicleCreate();

  useEffect(() => {
    setTitle(t('vehicleCreate.title'));
    setLeftButtons(<Menu />);
    setRightButtons(
      <Button
        fill='none'
        loading={isPending}
        onClick={() => handleNewVehicle()}
      >
        <AddIcon />
      </Button>
    );
  }, []);

  // methods
  const handleNewVehicle = () => {
    const values = form.getFieldsValue();
    console.log(values);
    save(values, {
      onSettled(data, error, variables, context) {
        if (data == 200) {
          Toast.show({ content: t('vehicleCreate.toastSuccess'), maskClassName: 'toast-green' });
          navigate(appRoute.tab.vehicle);
        }
      },
    });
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
        label={t('vehicleCreate.name')}
        rules={[{ required: true, message: 'Required!' }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name='brandName'
        label={t('vehicleCreate.brandName')}
        rules={[{ required: true, message: 'Required!' }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name='modelName'
        label={t('vehicleCreate.modelName')}
        rules={[{ required: true, message: 'Required!' }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name='year'
        label={t('vehicleCreate.year')}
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
        label={t('vehicleCreate.fuelType')}
        rules={[{ required: true, message: 'Required!' }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name='tankCapacity'
        label={t('vehicleCreate.tankCapacity')}
        rules={[{ required: true, message: 'Required!' }]}
      >
        <Input type='number' />
      </Form.Item>

      <Form.Header>{t('vehicleCreate.optional')}</Form.Header>
      <Form.Item
        name='licenseNo'
        label={t('vehicleCreate.licenseNo')}
        rules={[{ required: true, message: 'Required!' }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name='vin'
        label={t('vehicleCreate.vin')}
        rules={[{ required: true, message: 'Required!' }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name='note'
        label={t('vehicleCreate.note')}
        rules={[{ required: true, message: 'Required!' }]}
      >
        <TextArea rows={2} />
      </Form.Item>
    </Form>
  );
};

export default VehicleCreate;
