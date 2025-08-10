import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Button, ConfigProvider, DatePicker, Divider, Form, Input, InputNumber, Select } from 'antd';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useVehicleCreate } from '@services/vehicle/vehicleQuery';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { ArrowIcon } from '@assets/icons/ArrowIcon';
import { useNavigationBarContext } from '@components/navigation-bar/NavigationContext';
import { showMessage } from '@utils/commonUtils';
import { appRoute } from '@utils/appRouter';
import { useVehicleExpenseCreate } from '@services/expense/expenseQuery';
import { VehicleExpenseRequest, Vehicle } from '@shared/dist';
import { DatePicker as DatePickerJalali, JalaliLocaleListener } from 'antd-jalali-fixed';
import { REGEX_SEPARATE_NUMBER, REGEX_SEPARATE_SIGN } from '@utils/_constant';
import fa_IR from 'antd/locale/fa_IR';
import dayjs from 'dayjs';

const { TextArea } = Input;

const VehicleCreate: React.FC = () => {
  const navigate = useNavigate();
  const { t, language } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { setNavigationVisible } = useNavigationBarContext();
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [formCreate] = Form.useForm<Vehicle>();
  const [formExpense] = Form.useForm<VehicleExpenseRequest>();

  // Queries
  const { mutate: create, isPending: isPendingCreate } = useVehicleCreate();
  const { mutate: createExpense, isPending: isPendingExpense } = useVehicleExpenseCreate();

  // Effect
  useEffect(() => {
    setNavigationVisible(false);

    return () => setNavigationVisible(true);
  }, []);

  useEffect(() => {
    setTitle(t('vehicleCreate.title'));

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
        loading={isPendingCreate || isPendingExpense}
        onClick={handleSave}
      >
        {t('message.save')}
      </Button>
    );
  }, [isPendingCreate, isPendingExpense]);

  const handleSave = async () => {
    try {
      const [valuesCreate, valuesExpense] = await Promise.all([
        formCreate.validateFields(),
        formExpense.validateFields(),
      ]);

      // Create new vehicle
      create(valuesCreate, {
        onSuccess(res) {
          if (res?.status >= 200 && res?.status < 300 ) {
            const vehicleId = res.data;

            const payload: VehicleExpenseRequest = {
              ...valuesExpense,
              vehicleId: vehicleId!,
              dateTime: dayjs(selectedDate!).toISOString(),
              expense: { type: 'Buy' },
            };
            delete (payload as any).date;

            createExpense(payload, {
              onSuccess(resExpense) {
                if (resExpense.status == 200) {
                  showMessage({ content: t('vehicleCreate.toastSuccess'), status: 'success' });
                  navigate(appRoute.page.vehicles);
                }
              },
            });
          } else {
            showMessage({ content: t('vehicleCreate.toastError'), status: 'error' });
          }
        },
      });
    } catch (error: any) {
      showMessage({ content: t('message.validationFailed'), status: 'warning' });
    }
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
        form={formCreate}
        layout='horizontal'
        // requiredMark={false}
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
            placeholder={t('vehicleForm.fuelTypePlaceholder')}
            options={fuelTypeOptions}
          />
        </Form.Item>

        <Form.Item
          name='tankCapacity'
          label={t('vehicleForm.tankCapacity')}
          rules={[{ required: true, message: t('message.required') }]}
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

      <Divider type='horizontal'>{t('vehicleCreate.titleBuy')}</Divider>

      <Form
        form={formExpense}
        layout='horizontal'
        // requiredMark={false}
        labelCol={{ xs: { span: 6 }, sm: { span: 6 } }}
        wrapperCol={{ xs: { span: 18 }, sm: { span: 18 } }}
      >
        {language == 'en' ? (
          <Form.Item
            label={t('vehicleCreate.date')}
            // name='dateTime'
            rules={[{ required: true, message: t('message.required') }]}
          >
            <DatePicker
              style={{ width: '100%' }}
              placeholder={t('vehicleCreate.datePlaceholder')}
              onChange={value => {
                setSelectedDate(dayjs(value).toJSON());
              }}
            />
          </Form.Item>
        ) : (
          <ConfigProvider locale={fa_IR}>
            <JalaliLocaleListener />
            <Form.Item
              label={t('vehicleCreate.date')}
              name='date'
              rules={[{ required: true, message: t('message.required') }]}
            >
              <DatePickerJalali
                style={{ width: '100%' }}
                placeholder={t('vehicleCreate.datePlaceholder')}
                onChange={value => {
                  setSelectedDate(dayjs(value).toJSON());
                }}
              />
            </Form.Item>
          </ConfigProvider>
        )}
        <Form.Item
          label={t('vehicleCreate.price')}
          name='price'
          rules={[{ required: true, message: t('message.required') }]}
        >
          <InputNumber
            placeholder={t('vehicleCreate.pricePlaceholder')}
            suffix={t('message.price')}
            style={{ width: '100%' }}
            formatter={value => `${value}`.replace(REGEX_SEPARATE_NUMBER, ',')}
            parser={value => value?.replace(REGEX_SEPARATE_SIGN, '') as unknown as number}
          />
        </Form.Item>
        <Form.Item
          label={t('vehicleCreate.odometer')}
          name='odometer'
          rules={[{ required: true, message: t('message.required') }]}
        >
          <InputNumber
            placeholder={t('vehicleCreate.odometerPlaceholder')}
            style={{ width: '100%' }}
            formatter={value => `${value}`.replace(REGEX_SEPARATE_NUMBER, ',')}
            parser={value => value?.replace(REGEX_SEPARATE_SIGN, '') as unknown as number}
          />
        </Form.Item>
        <Form.Item
          label={t('vehicleCreate.place')}
          name='place'
        >
          <Input
            placeholder={t('vehicleCreate.placePlaceholder')}
            style={{ width: '100%' }}
          />
        </Form.Item>
      </Form>
    </>
  );
};

export default VehicleCreate;
