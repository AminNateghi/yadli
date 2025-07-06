import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Button, DatePicker, Form, Input, TextArea, Toast } from 'antd-mobile';
import { Menu } from '@components/menu/Menu';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useVehicleCreate, useVehicleDetails, useVehicleUpdate } from '@services/vehicle/vehicleQuery';
import { AddIcon } from '@assets/icons/AddIcon';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { IResponseVehicle, IVehicle } from '../../../../domain/src';
import appRoute from '@utils/app-router';
import { cleanData } from '@utils/formUtils';
import { TickIcon } from '@assets/icons/TickIcon';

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
  const { data, isFetching } = useVehicleDetails(isEditMode, id || '');

  const initialValues: IVehicle = {
    brandName: '',
    fuelType: 'Petrol',
    licenseNo: '',
    modelName: '',
    name: '',
    note: '',
    tankCapacity: 40,
    vin: '',
    year: '',
  };

  useEffect(() => {
    setTitle(isEditMode ? t('vehicleUpdate.title') : t('vehicleCreate.title'));
    setLeftButtons(<Menu />);
    setRightButtons(
      <Button
        fill='none'
        loading={isPendingCreate || isFetching || isPendingUpdate}
        onClick={() => handleSave()}
      >
        <TickIcon />
      </Button>
    );
  }, [isEditMode, isPendingCreate, isFetching, isPendingUpdate]);

  useEffect(() => {
    if (isEditMode && data) {
      form.setFieldsValue(cleanData(data));
    } else {
      form.resetFields();
    }
  }, [isEditMode, form, data]);

  // methods
  const handleSave = () => {
    form.validateFields().then(values => {
      if (isEditMode && id) {
        update(values, {
          onSettled(response) {
            if (response == 200) {
              Toast.show({ content: t('vehicleUpdate.toastSuccess'), maskClassName: 'toast-green' });
              navigate(appRoute.tab.vehicle);
            } else {
              Toast.show({ content: t('vehicleUpdate.toastError'), maskClassName: 'toast-red' });
            }
          },
        });
      } else {
        create(values, {
          onSettled(response) {
            if (response == 200) {
              Toast.show({ content: t('vehicleCreate.toastSuccess'), maskClassName: 'toast-green' });
              navigate(appRoute.tab.vehicle);
            } else {
              Toast.show({ content: t('vehicleCreate.toastError'), maskClassName: 'toast-red' });
            }
          },
        });
      }
    });
  };

  return (
    <Form
      form={form}
      layout='horizontal'
      mode='card'
      requiredMarkStyle='none'
    >
      <Form.Header>{t('vehicleForm.info')}</Form.Header>
      <Form.Item
        name='name'
        label={t('vehicleForm.name')}
        rules={[{ required: true, message: t('message.required') }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name='brandName'
        label={t('vehicleForm.brandName')}
        initialValue={''}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name='modelName'
        label={t('vehicleForm.modelName')}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name='year'
        label={t('vehicleForm.year')}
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
      >
        <Input />
      </Form.Item>
      <Form.Item
        name='tankCapacity'
        label={t('vehicleForm.tankCapacity')}
      >
        <Input type='number' />
      </Form.Item>

      <Form.Header>{t('vehicleForm.optional')}</Form.Header>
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
        <TextArea rows={2} />
      </Form.Item>
    </Form>
  );
};

export default VehicleForm;
