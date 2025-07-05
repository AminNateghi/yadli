import { useEffect } from 'react';
import { Button, Divider, Form, Input, List, NumberKeyboard, SpinLoading, TextArea, Toast } from 'antd-mobile';
import { Menu } from '@components/menu/Menu';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useVehicleCreate, useVehicles } from '@services/vehicle/vehicleQuery';
import { AddIcon } from '@assets/icons/AddIcon';
import { useNavigate } from 'react-router';
import appRoute from '@utils/app-router';
import { IVehicle } from '../../../../domain/src';

const VehicleCreate: React.FC = () => {
  const navigate = useNavigate();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const [form] = Form.useForm<IVehicle>();

  // queries
  const { mutate: save, isPending } = useVehicleCreate();

  useEffect(() => {
    setTitle('ثبت ماشین');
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
          Toast.show({ content: 'Vehicle added', maskClassName: 'toast-green' });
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
        label='name'
        rules={[{ required: true, message: 'Required!' }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name='brandName'
        label='brandName'
        rules={[{ required: true, message: 'Required!' }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name='modelName'
        label='modelName'
        rules={[{ required: true, message: 'Required!' }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name='year'
        label='year'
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
        label='fuelType'
        rules={[{ required: true, message: 'Required!' }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name='tankCapacity'
        label='tankCapacity'
        rules={[{ required: true, message: 'Required!' }]}
      >
        <Input type='number' />
      </Form.Item>

      <Form.Header>Optiopnal</Form.Header>
      <Form.Item
        name='licenseNo'
        label='licenseNo'
        rules={[{ required: true, message: 'Required!' }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name='vin'
        label='vin'
        rules={[{ required: true, message: 'Required!' }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name='note'
        label='note'
        rules={[{ required: true, message: 'Required!' }]}
      >
        <TextArea rows={2} />
      </Form.Item>
    </Form>
  );
};

export default VehicleCreate;
