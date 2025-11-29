import React, { useEffect, useState } from 'react';
import { Button, DatePicker, Form, Input, InputNumber, Select } from 'antd';
import { useNavigate } from 'react-router';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useNavigationBarContext } from '@components/navigation-bar/NavigationContext';
import { ArrowIcon } from '@assets/icons/ArrowIcon';
import { appRoute } from '@utils/appRouter';
import { ExpenseType, HistoryType, ReminderCreateDto, ServiceType } from '@shared/dist';
import { showMessage } from '@utils/commonUtils';
import { SelectVehicle } from '@components/select-vehicle/SelectVehicle';
import { useVehicleContext } from '@components/select-vehicle/VehicleContext';
import { useReminderCreate } from '@services/reminder/reminderQuery';
import EmptyParking from '@pages/vehicles/EmptyParking';
import dayjs, { Dayjs } from 'dayjs';

const ReminderModeEnum: {
  ByDistance: 'ByDistance';
  ByTime: 'ByTime';
  Both: 'Both';
} = {
  ByDistance: 'ByDistance',
  ByTime: 'ByTime',
  Both: 'Both',
};
export type ReminderMode = (typeof ReminderModeEnum)[keyof typeof ReminderModeEnum];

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

const ReminderCreate: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { emptyParking } = useVehicleContext();
  const { setNavigationVisible } = useNavigationBarContext();
  const [selectedType, setSelectedType] = useState<HistoryType>('Notification');
  const [selectedJustOneTime, setSelectedJustOneTime] = useState<boolean>(false); // false: just one time, true: repeat every
  const [selectedReminderMode, setSelectedReminderMode] = useState<ReminderMode>('Both');
  const [form] = Form.useForm<FormValues>();

  // query
  const { mutate: save, isPending } = useReminderCreate();

  const typeOptions = [
    { value: 'Fuel', label: t(`reminderType.Fuel`) },
    { value: 'Service', label: t(`reminderType.Service`) },
    { value: 'Expense', label: t(`reminderType.Expense`) },
    { value: 'Notification', label: t(`reminderType.Notification`) },
  ];

  const justOneTimeOptions = [
    { value: true, label: t('reminderForm.justOneTime') },
    { value: false, label: t('reminderForm.repeatEvery') },
  ];

  const expenseTypeOptions = [
    { value: 'Fine', label: t(`expenseType.fine`) },
    { value: 'Reimbursement', label: t(`expenseType.reimbursement`) },
    { value: 'Insurances', label: t(`expenseType.insurances`) },
    { value: 'Parking', label: t(`expenseType.parking`) },
    { value: 'Tax', label: t(`expenseType.tax`) },
    { value: 'Tolls', label: t(`expenseType.tolls`) },
    { value: 'Registration', label: t(`expenseType.registration`) },
    { value: 'Other', label: t(`expenseType.other`) },
  ];

  const serviceTypeOptions = [
    { value: 'Engine', label: t(`serviceType.Engine`) },
    { value: 'Lubricants', label: t(`serviceType.Lubricants`) },
    { value: 'Body', label: t(`serviceType.Body`) },
    { value: 'SuspensionSystem', label: t(`serviceType.SuspensionSystem`) },
    { value: 'Battery', label: t(`serviceType.Battery`) },
    { value: 'CarWash', label: t(`serviceType.CarWash`) },
    { value: 'BreakSystem', label: t(`serviceType.BreakSystem`) },
    { value: 'Tires', label: t(`serviceType.Tires`) },
    { value: 'AirConditioning', label: t(`serviceType.AirConditioning`) },
    { value: 'Coolant', label: t(`serviceType.Coolant`) },
    { value: 'Repair', label: t(`serviceType.Repair`) },
    { value: 'Tuning', label: t(`serviceType.Tuning`) },
    { value: 'Other', label: t(`serviceType.Other`) },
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

  const reminderModeTypeOptions = [
    { value: 'ByDistance', label: t(`reminderMode.ByDistance`) },
    { value: 'ByTime', label: t(`reminderMode.ByTime`) },
    { value: 'Both', label: t(`reminderMode.Both`) },
  ];

  // Effect
  useEffect(() => {
    setTitle(t('reminderForm.titleCreate'));

    setLeftButtons(
      <Button
        type='link'
        onClick={() => navigate(appRoute.page.reminders)}
        icon={<ArrowIcon rotate={90} />}
      />
    );
    setRightButtons(<></>);

    setNavigationVisible(false);
    setSelectedType('Notification');
    setSelectedJustOneTime(false);
    setSelectedReminderMode('Both');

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
          type: selectedType,
          expenseType: values.expenseType ?? null,
          serviceType: values.serviceType ?? null,
          justOneTime: selectedJustOneTime,
          intervalKm: values.intervalKm ?? null,
          intervalDays: selectedJustOneTime ? daysDiff : values.intervalDays,
          byDistance: selectedReminderMode === 'ByDistance' || selectedReminderMode === 'Both',
          byTime: selectedReminderMode === 'ByTime' || selectedReminderMode === 'Both',
          note: values.note ?? null,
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
        labelCol={{ xs: { span: 6 }, sm: { span: 6 } }}
        wrapperCol={{ xs: { span: 18 }, sm: { span: 18 } }}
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
            options={typeOptions}
            defaultValue={selectedType}
            onChange={value => setSelectedType(value)}
          />
        </Form.Item>

        {selectedType === 'Service' && (
          <Form.Item
            label={t('serviceForm.serviceType')}
            name={'serviceType'}
          >
            <Select options={serviceTypeOptions} />
          </Form.Item>
        )}

        {selectedType === 'Expense' && (
          <Form.Item
            label={t('expenseForm.expenseType')}
            name={'expenseType'}
          >
            <Select options={expenseTypeOptions} />
          </Form.Item>
        )}

        <Form.Item label={t('reminderForm.repeatLabel')}>
          <Select
            options={justOneTimeOptions}
            defaultValue={selectedJustOneTime}
            onChange={value => setSelectedJustOneTime(Boolean(value))}
          />
        </Form.Item>

        <Form.Item
          label={selectedJustOneTime ? t('reminderForm.byDistanceJustOne') : t('reminderForm.byDistance')}
          name='intervalKm'
          wrapperCol={{ span: 9 }}
          rules={[
            {
              required: selectedReminderMode == 'ByDistance' || selectedReminderMode == 'Both',
              message: t('message.required'),
            },
          ]}
        >
          <InputNumber
            precision={0}
            min={10}
            style={{ width: '100%' }}
          />
        </Form.Item>

        {selectedJustOneTime ? (
          <Form.Item
            label={t('reminderForm.byDate')}
            name='intervalDate'
            wrapperCol={{ span: 9 }}
            rules={[
              {
                required: selectedReminderMode == 'ByTime' || selectedReminderMode == 'Both',
                message: t('message.required'),
              },
            ]}
          >
            <DatePicker
              style={{ width: '100%' }}
              placeholder=''
              minDate={dayjs()}
            />
          </Form.Item>
        ) : (
          <Form.Item
            label={t('reminderForm.byTime')}
            name='intervalDays'
            wrapperCol={{ span: 9 }}
            rules={[
              {
                required: selectedReminderMode == 'ByTime' || selectedReminderMode == 'Both',
                message: t('message.required'),
              },
            ]}
          >
            <Select
              options={daysTypeOptions}
              style={{ width: '100%' }}
            />
          </Form.Item>
        )}

        <Form.Item label={t('reminderForm.reminderMode')}>
          <Select
            options={reminderModeTypeOptions}
            defaultValue={selectedReminderMode}
            onChange={value => setSelectedReminderMode(value as ReminderMode)}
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
          loading={isPending}
        >
          {t('message.save')}
        </Button>
      </Form>
    </>
  );
};

export default ReminderCreate;
