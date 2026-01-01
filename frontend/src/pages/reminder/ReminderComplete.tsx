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
import { useReminderComplete } from '@services/reminder/reminderQuery';
import EmptyParking from '@pages/vehicles/EmptyParking';
//#endregion

//#region Component
const ReminderComplete: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { emptyParking } = useVehicleContext();
  const { setNavigationVisible } = useNavigationBarContext();
  const [form] = Form.useForm<ReminderCompleteDto>();

  // query
  const { mutate: save, isPending } = useReminderComplete();

  // Effect
  useEffect(() => {
    setTitle(t('reminderForm.titleCreate'));

    setLeftButtons(
      <Button
        type='link'
        onClick={() => navigate(appRoute.page.reminders)}
        icon={<ArrowIcon />}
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
        message='ثبت سابقه'
        description='با تکمیل این وظیفه، یک رکورد سابقه برای خودروی شما ایجاد شده و یادآور به صورت خودکار برای دوره بعدی تنظیم مجدد می‌شود.'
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
        <Form.Item
          label='تاریخ انجام'
          name='date'
          rules={[{ required: true, message: 'لطفا تاریخ را وارد کنید' }]}
        >
          <DatePicker style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item
          label='کیلومتر (km)'
          name='odometer'
          rules={[
            { required: true, message: 'لطفا کیلومتر را وارد کنید' },
            { type: 'number', min: 0, message: 'کیلومتر نامعتبر است' },
          ]}
        >
          <InputNumber
            style={{ width: '100%' }}
            formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
            parser={value => value!.replace(/\$\s?|(,*)/g, '')}
          />
        </Form.Item>

        <Form.Item
          label='هزینه (تومان/ریال)'
          name='price'
          rules={[{ required: true, message: 'لطفا هزینه را وارد کنید' }]}
        >
          <InputNumber
            style={{ width: '100%' }}
            // formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
            // parser={value => value!.replace(/\$\s?|(,*)/g, '')}
            min={0}
          />
        </Form.Item>

        <Form.Item
          label='یادداشت (اختیاری)'
          name='note'
        >
          <Input.TextArea
            rows={2}
            placeholder='نام تعمیرگاه، برند قطعه و...'
          />
        </Form.Item>

        <Button
          block
          type='primary'
          htmlType='submit'
          loading={isPending}
        >
          تایید و ثبت
        </Button>
      </Form>
    </>
  );
};

export default ReminderComplete;
//#endregion
