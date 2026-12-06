import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Button, DatePicker, Form, Input, InputNumber, Spin } from 'antd';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { ArrowIcon } from '@assets/icons/ArrowIcon';
import { useNavigationBarContext } from '@components/navigation-bar/NavigationContext';
import { showMessage } from '@utils/commonUtils';
import { appRoute } from '@utils/appRouter';
import { useVehicleExpenseById, useVehicleExpenseUpdate } from '@services/expenseQuery';
import { VehicleExpenseForm } from '@shared/dist';
import { DATE_FORMAT, REGEX_SEPARATE_NUMBER, REGEX_SEPARATE_SIGN } from '@utils/_constant';
import PersianDatePicker from '@components/persian-datepicker/PersianDatePicker';
import dayjs from 'dayjs';

const { TextArea } = Input;

const ExpenseBuy: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { t, language } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { setNavigationVisible } = useNavigationBarContext();
  const [form] = Form.useForm<VehicleExpenseForm>();

  // Queries
  const { mutate: update, isPending } = useVehicleExpenseUpdate();
  const { data: dataSource, isFetching } = useVehicleExpenseById(true, id!);

  // Effect
  useEffect(() => {
    setNavigationVisible(false);

    return () => setNavigationVisible(true);
  }, []);

  useEffect(() => {
    setTitle(t('expenseUpdateBuy.title'));

    setLeftButtons(
      <Button
        type='link'
        onClick={() => navigate(appRoute.page.vehicles)}
        icon={<ArrowIcon rotate={language == 'en' ? 180 : 0} />}
      />
    );

    setRightButtons(<></>);
  }, []);

  useEffect(() => {
    if (dataSource?.success) {
      form.setFieldsValue({
        ...dataSource.data,
        // Ant Design's DatePicker works with Dayjs values, while the shared DTO types the date as Date.
        dateTime: dayjs(dataSource.data?.dateTime) as unknown as Date,
      });
    }
  }, [dataSource]);

  const handleSave = async () => {
    form
      .validateFields()
      .then(values => {
        if (id) {
          // Update existing vehicle
          update(
            { ...values, id },
            {
              onSuccess(res) {
                if (res?.success) {
                  showMessage({ content: t('vehicleUpdate.toastSuccess'), status: 'success' });
                  navigate(appRoute.tab.timeline);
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
      });
  };

  //#region JSX
  return (
    <Spin spinning={isFetching}>
      <Form
        form={form}
        layout='horizontal'
        labelCol={{ xs: { span: 6 }, sm: { span: 6 } }}
        wrapperCol={{ xs: { span: 18 }, sm: { span: 18 } }}
      >
        {language == 'en' ? (
          <Form.Item
            label={t('vehicleCreate.date')}
            name='dateTime'
            rules={[{ required: true, message: t('message.required') }]}
          >
            <DatePicker
              style={{ width: '100%' }}
              format={DATE_FORMAT}
              placeholder={t('vehicleCreate.datePlaceholder')}
            />
          </Form.Item>
        ) : (
          <Form.Item
            label={t('vehicleCreate.date')}
            name='dateTime'
            rules={[{ required: true, message: t('message.required') }]}
          >
            <PersianDatePicker
              placeholder={t('vehicleCreate.datePlaceholder')}
              onChange={value => form.setFieldValue('dateTime', value?.date?.toISOString())}
            />
          </Form.Item>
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

        <Form.Item
          name='note'
          label={t('vehicleForm.note')}
          initialValue={''}
        >
          <TextArea rows={3} />
        </Form.Item>

        <Button
          block
          type='primary'
          loading={isPending}
          onClick={handleSave}
        >
          {t('message.save')}
        </Button>
      </Form>
    </Spin>
  );
};
//#endregion

export default ExpenseBuy;
