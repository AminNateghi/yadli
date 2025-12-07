//#region Imports
import dayjs, { Dayjs } from 'dayjs';
import React, { useEffect, useState } from 'react';
import { Button, DatePicker, Form, Input, InputNumber, Select } from 'antd';
import { useNavigate } from 'react-router';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useNavigationBarContext } from '@components/navigation-bar/NavigationContext';
import { ArrowIcon } from '@assets/icons/ArrowIcon';
import { appRoute } from '@utils/appRouter';
import {
  ExpenseType,
  HistoryType,
  ReminderCreateDto,
  ReminderFrequency,
  ReminderTimeType,
  ReminderType,
  ServiceType,
} from '@shared/dist';
import { showMessage } from '@utils/commonUtils';
import { SelectVehicle } from '@components/select-vehicle/SelectVehicle';
import { useVehicleContext } from '@components/select-vehicle/VehicleContext';
import { useReminderCreate } from '@services/reminder/reminderQuery';
import EmptyParking from '@pages/vehicles/EmptyParking';
import { expenseTypeOptions, serviceTypeOptions } from '@utils/optionsItemsUtils';
//#endregion

interface FormValues {
  title: string;
  type: HistoryType;
  serviceType?: ServiceType | null;
  expenseType?: ExpenseType | null;
  intervalKm?: number;
  intervalDays?: number;
  intervalDate?: Dayjs;
  isActive: boolean;
  note?: string;
}

//#region Component
const ReminderCreate: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { emptyParking } = useVehicleContext();
  const { setNavigationVisible } = useNavigationBarContext();
  const [historyType, setHistoryType] = useState<HistoryType>('Notification');
  const [reminderType, setReminderType] = useState<ReminderType>('Both');
  const [reminderTimeType, setReminderTimeType] = useState<ReminderTimeType>('FixedDate');
  const [frequency, setFrequency] = useState<ReminderFrequency>('OneTime');
  const [form] = Form.useForm<FormValues>();

  // query
  const { mutate: save, isPending } = useReminderCreate();

  const historyTypeOptions = [
    { value: 'Fuel', label: t(`reminderType.Fuel`) },
    { value: 'Service', label: t(`reminderType.Service`) },
    { value: 'Expense', label: t(`reminderType.Expense`) },
    { value: 'Notification', label: t(`reminderType.Notification`) },
  ];

  const frequencyOptions = [
    { value: 'OneTime', label: t('reminderForm.justOneTime') },
    { value: 'Recurring', label: t('reminderForm.repeatEvery') },
  ];

  const daysTypeOptions = [
    { value: 3, label: t('reminderDays.ThreeDays') },
    { value: 7, label: t('reminderDays.OneWeek') },
    { value: 14, label: t('reminderDays.TwoWeeks') },
    { value: 30, label: t('reminderDays.OneMonth') },
    { value: 90, label: t('reminderDays.ThreeMonths') },
    { value: 270, label: t('reminderDays.SixMonths') },
    { value: 365, label: t('reminderDays.OneYear') },
    { value: 730, label: t('reminderDays.TwoYears') },
  ];

  const reminderTypeOptions = [
    { value: 'Distance', label: t(`reminderMode.ByDistance`) },
    { value: 'Time', label: t(`reminderMode.ByTime`) },
    { value: 'Both', label: t(`reminderMode.Both`) },
  ];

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
    setHistoryType('Notification');
    setReminderType('Both');
    setFrequency('OneTime');
    setReminderTimeType('FixedDate');

    return () => setNavigationVisible(true);
  }, []);

  const handleSave = () => {
    form
      .validateFields()
      .then(values => {
        const targetDate = dayjs(values.intervalDate);
        const daysDiff = targetDate.diff(dayjs(), 'day');

        const payload: ReminderCreateDto = {
          title: values.title,
          type: historyType,
          expenseType: values.expenseType ?? null,
          serviceType: values.serviceType ?? null,
          timeType: reminderTimeType ? 'FixedDate' : 'RelativeDays',
          distanceKm: values.intervalKm,
          relativeDays: reminderTimeType == 'RelativeDays' ? daysDiff : values.intervalDays,
          reminderType: reminderType,
          frequency: frequency,
          note: values.note,
          fixedDate: dayjs(values.intervalDate).toDate(),
        };

        save(payload, {
          onSettled() {
            showMessage({ content: t('message.toastSave'), status: 'success' });
            navigate(appRoute.page.reminders);
          },
          onError() {
            showMessage({ content: t('message.toastError'), status: 'error' });
          },
        });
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
      <SelectVehicle />

      <Form
        form={form}
        layout='horizontal'
        requiredMark={false}
        labelCol={{ xs: { span: 7 }, sm: { span: 7 } }}
        wrapperCol={{ xs: { span: 17 }, sm: { span: 17 } }}
        onFinish={handleSave}
      >
        <Form.Item
          label={t('reminderForm.titleList')}
          name='title'
          rules={[{ required: true, message: t('message.required') }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label={t('reminderForm.reminderType')}
          rules={[{ required: true, message: t('message.required') }]}
        >
          <Select
            options={historyTypeOptions}
            defaultValue={historyType}
            onChange={value => setHistoryType(value)}
          />
        </Form.Item>

        {historyType === 'Service' && (
          <Form.Item
            label={t('serviceForm.serviceType')}
            name={'serviceType'}
          >
            <Select options={serviceTypeOptions(t)} />
          </Form.Item>
        )}

        {historyType === 'Expense' && (
          <Form.Item
            label={t('expenseForm.expenseType')}
            name={'expenseType'}
          >
            <Select options={expenseTypeOptions(t)} />
          </Form.Item>
        )}

        <Form.Item label={t('reminderForm.repeatLabel')}>
          <Select
            options={frequencyOptions}
            defaultValue={frequency}
            onChange={value => setFrequency(value as ReminderFrequency)}
          />
        </Form.Item>

        <Form.Item
          label={frequency == 'OneTime' ? t('reminderForm.byDistanceJustOne') : t('reminderForm.byDistance')}
          name='intervalKm'
          rules={[
            {
              required: reminderType == 'Distance' || reminderType == 'Both',
              message: t('message.required'),
            },
          ]}
        >
          <InputNumber
            precision={0}
            min={10}
            style={{ width: '50%' }}
          />
        </Form.Item>

        {frequency == 'OneTime' ? (
          <Form.Item
            label={t('reminderForm.byDate')}
            name='intervalDate'
            rules={[
              {
                required: reminderType == 'Time' || reminderType == 'Both',
                message: t('message.required'),
              },
            ]}
          >
            <DatePicker
              placeholder=''
              minDate={dayjs()}
              style={{ width: '50%' }}
            />
          </Form.Item>
        ) : (
          <Form.Item
            label={t('reminderForm.byTime')}
            name='intervalDays'
            rules={[
              {
                required: reminderType == 'Time' || reminderType == 'Both',
                message: t('message.required'),
              },
            ]}
          >
            <Select
              options={daysTypeOptions}
              style={{ width: '50%' }}
            />
          </Form.Item>
        )}

        <Form.Item label={t('reminderForm.reminderMode')}>
          <Select
            options={reminderTypeOptions}
            defaultValue={reminderType}
            onChange={value => setReminderType(value as ReminderType)}
          />
        </Form.Item>

        <Form.Item
          label={t('reminderForm.note')}
          name='note'
        >
          <Input.TextArea rows={3} />
        </Form.Item>

        <Button
          htmlType='submit'
          block
          type='primary'
          size='large'
          loading={isPending}
        >
          {t('message.save')}
        </Button>
      </Form>
    </>
  );
};

export default ReminderCreate;
//#endregion
