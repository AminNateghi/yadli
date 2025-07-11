import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Button, CheckList, Form, Input, List, Popup, SearchBar, TextArea, Toast } from 'antd-mobile';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useVehicleCreate, useVehicleDetails, useVehicleUpdate } from '@services/vehicle/vehicleQuery';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { IVehicle } from '../../../../domain/src';
import { TickIcon } from '@assets/icons/TickIcon';
import { ArrowIcon } from '@assets/icons/ArrowIcon';
import { FuelType } from '@prisma/client';
import appRoute from '@utils/app-router';
import SuggestionInput from '@components/suggestion-input/SuggestionInput';

const VehicleForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const isEditMode = !!id;
  const navigate = useNavigate();
  const { t, tString } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const [fuelTypeVisible, setFuelTypeVisible] = useState(false);
  const [selectedFuelType, setSelectedFuelType] = useState<{ type: FuelType; translate: string }>();
  const [form] = Form.useForm<IVehicle>();

  // queries
  const { mutate: create, isPending: isPendingCreate } = useVehicleCreate();
  const { mutate: update, isPending: isPendingUpdate } = useVehicleUpdate();
  const { data, isFetching } = useVehicleDetails(isEditMode, id || '');

  useEffect(() => {
    setTitle(isEditMode ? t('vehicleUpdate.title') : t('vehicleCreate.title'));
    setRightButtons(
      <Button
        fill='none'
        loading={isPendingCreate || isFetching || isPendingUpdate}
        onClick={() => navigate(appRoute.page.vehicles)}
      >
        <ArrowIcon rotate={-90} />
      </Button>
    );
    setLeftButtons(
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
      form.setFieldsValue({
        name: data.name ?? '',
        brandName: data.brandName ?? '',
        modelName: data.modelName ?? '',
        fuelType: data.fuelType ?? 'Petrol',
        licenseNo: data.licenseNo ?? '',
        note: data.note ?? '',
        tankCapacity: data.tankCapacity ?? 50,
        vin: data.vin ?? '',
        year: data.year ?? '',
      });
      if (data.fuelType) {
        setSelectedFuelType({
          type: data.fuelType as FuelType,
          translate: 'fuelType.' + data.fuelType,
        });
      } else {
        setSelectedFuelType({
          type: 'Other',
          translate: 'fuelType.other',
        });
      }
    } else {
      form.resetFields();
    }
  }, [isEditMode, form, data]);

  // methods
  const handleFuelType = (value: string) => {
    setSelectedFuelType({
      type: value as FuelType,
      translate: 'fuelType.' + value.toLowerCase(),
    });
    setFuelTypeVisible(false);
  };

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
    <>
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
        {/* <Form.Item
          name='brandName'
          label={t('vehicleForm.brandName')}
          initialValue={''}
        >
          {/* <Input />

        </Form.Item> */}

        <Form.Item
          name='modelName'
          label={t('vehicleForm.modelName')}
        >
          <SuggestionInput />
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
          // name='fuelType'
          label={t('vehicleForm.fuelType')}
        >
          <Input
            value={tString(selectedFuelType?.translate!)}
            onClick={() => setFuelTypeVisible(true)}
          />
        </Form.Item>
        <Form.Item
          name='tankCapacity'
          label={t('vehicleForm.tankCapacity')}
        >
          <div style={{ display: 'flex' }}>
            <Input type='number' />
            <small>{t('message.liter')}</small>
          </div>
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

      <Popup
        visible={fuelTypeVisible}
        onMaskClick={() => {
          setFuelTypeVisible(false);
        }}
        destroyOnClose
      >
        <div>
          <CheckList
            defaultValue={selectedFuelType?.type ? [selectedFuelType.type] : []}
            onChange={val => handleFuelType(val[0].toString())}
          >
            <CheckList.Item value={FuelType.Petrol}>{t(`fuelType.petrol`)}</CheckList.Item>
            <CheckList.Item value={FuelType.Diesel}>{t(`fuelType.diesel`)}</CheckList.Item>
            <CheckList.Item value={FuelType.Electric}>{t(`fuelType.electric`)}</CheckList.Item>
            <CheckList.Item value={FuelType.Gaseous}>{t(`fuelType.gaseous`)}</CheckList.Item>
            <CheckList.Item value={FuelType.Hybrid}>{t(`fuelType.hybrid`)}</CheckList.Item>
            <CheckList.Item value={FuelType.Other}>{t(`fuelType.other`)}</CheckList.Item>
          </CheckList>
        </div>
      </Popup>
    </>
  );
};

export default VehicleForm;
