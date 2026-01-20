//#region Imports
import dayjs from 'dayjs';
import React, { useEffect } from 'react';
import { Alert, Button, DatePicker, Form, Input, InputNumber } from 'antd';
import { useNavigate, useParams } from 'react-router';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useNavigationBarContext } from '@components/navigation-bar/NavigationContext';
import { ArrowIcon } from '@assets/icons/ArrowIcon';
import { appRoute } from '@utils/appRouter';
import { ReminderCompleteDto } from '@shared/dist';
import { showMessage } from '@utils/commonUtils';
import { useVehicleContext } from '@components/select-vehicle/VehicleContext';
import { useReminderComplete } from '@services/reminderQuery';
import { DATE_FORMAT, REGEX_SEPARATE_NUMBER, REGEX_SEPARATE_SIGN } from '@utils/_constant';
import PersianDatePicker from '@components/persian-datepicker/PersianDatePicker';
import EmptyParking from '@pages/vehicles/EmptyParking';
import LastOdometer from '@components/last-odometer/lastOdometer';
//#endregion

//#region Component
const ReminderComplete: React.FC = () => {
  const navigate = useNavigate();
  const { t, language } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { emptyParking } = useVehicleContext();
  const { setNavigationVisible } = useNavigationBarContext();
  const [form] = Form.useForm<ReminderCompleteDto>();

  // query
  const { mutate: save, isPending } = useReminderComplete();

  // Effect
  useEffect(() => {
    setTitle(t('reminderForm.titleComplete'));

    setLeftButtons(
      <Button
        type='link'
        onClick={() => navigate(appRoute.page.reminders)}
        icon={<ArrowIcon rotate={language == 'en' ? 180 : 0} />}
      />
    );
    setRightButtons(<></>);
    setNavigationVisible(false);

    return () => setNavigationVisible(true);
  }, []);

  const handleSave = () => {
    form
      .validateFields()
      .then(values => {
        save(
          {
            reminderId: id!,
            date: dayjs(values.date).toISOString(),
            odometer: values.odometer,
            price: values.price,
            note: values.note,
          },
          {
            onSuccess: res => {
              if (res.success) {
                showMessage({ status: 'success', content: t('message.toastSave') });
                navigate(appRoute.page.reminders);
              } else {
                showMessage({ status: 'error', content: t('message.toastError') });
              }
            },
            onError() {
              showMessage({ content: t('message.toastError'), status: 'error' });
            },
          }
        );
      })
      .catch(() => {
        showMessage({ content: t('message.validationFailed'), status: 'warning' });
      });
  };

  if (emptyParking) {
    return <EmptyParking />;
  }

  //#region JSX
  return (
    <>
      <Alert
        description={t('reminderForm.completeAlertDescription')}
        type='info'
        showIcon
        style={{ marginBottom: 16 }}
      />

      <Form
        form={form}
        layout='horizontal'
        requiredMark={false}
        labelCol={{ xs: { span: 7 }, sm: { span: 7 } }}
        wrapperCol={{ xs: { span: 17 }, sm: { span: 17 } }}
        onFinish={handleSave}
      >
        {language == 'en' ? (
          <Form.Item
            label={t('vehicle.date')}
            name='date'
            rules={[{ required: true, message: t('message.required') }]}
          >
            <DatePicker
              style={{ width: '100%' }}
              format={DATE_FORMAT}
              placeholder={t('vehicle.datePlaceholder')}
            />
          </Form.Item>
        ) : (
          <Form.Item
            label={t('vehicle.date')}
            name='date'
            rules={[{ required: true, message: t('message.required') }]}
          >
            <PersianDatePicker onChange={value => form.setFieldValue('date', value?.date.toISOString())} />
          </Form.Item>
        )}

        <Form.Item
          label={t('message.km')}
          name='odometer'
          extra={<LastOdometer />}
          rules={[{ required: true, message: t('message.required') }]}
        >
          <InputNumber
            suffix={t('message.km')}
            style={{ width: '100%' }}
            formatter={value => `${value}`.replace(REGEX_SEPARATE_NUMBER, ',')}
            parser={value => value?.replace(REGEX_SEPARATE_SIGN, '') as unknown as number}
          />
        </Form.Item>

        <Form.Item
          label={t('reminderForm.priceLabel')}
          name='price'
          rules={[{ required: true, message: t('message.required') }]}
        >
          <InputNumber
            suffix={t('message.price')}
            style={{ width: '100%' }}
            formatter={value => `${value}`.replace(REGEX_SEPARATE_NUMBER, ',')}
            parser={value => value?.replace(REGEX_SEPARATE_SIGN, '') as unknown as number}
          />
        </Form.Item>

        <Form.Item
          label={t('reminderForm.note')}
          name='note'
        >
          <Input.TextArea
            rows={2}
            placeholder={t('reminderForm.notePlaceholder')}
          />
        </Form.Item>

        <Button
          block
          type='primary'
          htmlType='submit'
          loading={isPending}
        >
          {t('message.save')}
        </Button>
      </Form>
    </>
  );
};

export default ReminderComplete;
//#endregion
