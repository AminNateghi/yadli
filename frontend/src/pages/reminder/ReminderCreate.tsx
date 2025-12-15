//#region Imports
import React, { useEffect, useState } from 'react';
import { Button, DatePicker, Form, Input, InputNumber, Select } from 'antd';
import { useNavigate } from 'react-router';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useNavigationBarContext } from '@components/navigation-bar/NavigationContext';
import { ArrowIcon } from '@assets/icons/ArrowIcon';
import { appRoute } from '@utils/appRouter';
import { HistoryType, ReminderCreateDto, ReminderType } from '@shared/dist';
import { showMessage } from '@utils/commonUtils';
import { SelectVehicle } from '@components/select-vehicle/SelectVehicle';
import { useVehicleContext } from '@components/select-vehicle/VehicleContext';
import { useReminderCreate } from '@services/reminder/reminderQuery';
import { expenseTypeOptions, serviceTypeOptions } from '@utils/optionsItemsUtils';
import EmptyParking from '@pages/vehicles/EmptyParking';
//#endregion

// interface FormValues {
//   title: string;
//   type: HistoryType;
//   serviceType?: ServiceType | null;
//   expenseType?: ExpenseType | null;
//   intervalKm?: number;
//   intervalDays?: number;
//   intervalDate?: Dayjs;
//   isActive: boolean;
//   note?: string;
// }

//#region Component
const ReminderCreate: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { emptyParking } = useVehicleContext();
  const { setNavigationVisible } = useNavigationBarContext();
  const [historyType, setHistoryType] = useState<HistoryType>('Notification');
  const [reminderType, setReminderType] = useState<ReminderType>('OneTime');
  const [form] = Form.useForm<ReminderCreateDto>();

  // query
  const { mutate: save, isPending } = useReminderCreate();

  const historyTypeOptions = [
    { value: 'Fuel', label: t(`reminderType.Fuel`) },
    { value: 'Service', label: t(`reminderType.Service`) },
    { value: 'Expense', label: t(`reminderType.Expense`) },
    { value: 'Notification', label: t(`reminderType.Notification`) },
  ];

  const reminderTypeOptions = [
    { value: 'OneTime', label: t('reminderForm.justOneTime') },
    { value: 'Repeating', label: t('reminderForm.repeatEvery') },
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
    setReminderType('OneTime');

    return () => setNavigationVisible(true);
  }, []);

  const handleSave = () => {
    form
      .validateFields()
      .then(values => {
        const payload: ReminderCreateDto = {
          ...values,
          type: reminderType as ReminderType,
          historyType: historyType,

          targetDate: values.targetDate!,
        };

        save(payload, {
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
          label={t('reminderForm.title')}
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

        <Form.Item
          label={t('reminderForm.repeatLabel')}
          name='type'
        >
          <Select
            options={reminderTypeOptions}
            defaultValue={reminderType}
            onChange={value => setReminderType(value as ReminderType)}
          />
        </Form.Item>

        {/* --- ONE TIME FORM --- */}
        {reminderType === 'OneTime' && (
          <>
            <Form.Item
              name='targetKm'
              label={t('reminderForm.byDistanceJustOne')}
            >
              <InputNumber style={{ width: '50%' }} />
            </Form.Item>
            <Form.Item
              name='targetDate'
              label={t('reminderForm.byDate')}
            >
              <DatePicker
                style={{ width: '50%' }}
                placeholder=''
              />
            </Form.Item>
          </>
        )}

        {/* --- REPEATING FORM --- */}
        {reminderType === 'Repeating' && (
          <>
            <Form.Item
              name='intervalKm'
              label={t('reminderForm.byDistance')}
            >
              <InputNumber style={{ width: '50%' }} />
            </Form.Item>

            <Form.Item
              label={t('reminderForm.byTime')}
              name='intervalDays'
            >
              <Select
                options={daysTypeOptions}
                style={{ width: '50%' }}
              />
            </Form.Item>
          </>
        )}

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
//#endregion
