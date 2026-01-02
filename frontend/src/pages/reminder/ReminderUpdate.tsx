//#region Imports
import dayjs from 'dayjs';
import React, { useEffect, useState } from 'react';
import { Button, DatePicker, Divider, Form, Input, InputNumber, Select } from 'antd';
import { useNavigate, useParams } from 'react-router';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useNavigationBarContext } from '@components/navigation-bar/NavigationContext';
import { ArrowIcon } from '@assets/icons/ArrowIcon';
import { appRoute } from '@utils/appRouter';
import { HistoryType, ReminderType, ReminderUpdateDto } from '@shared/dist';
import { showMessage } from '@utils/commonUtils';
import { SelectVehicle } from '@components/select-vehicle/SelectVehicle';
import { useVehicleContext } from '@components/select-vehicle/VehicleContext';
import { useReminderById, useReminderUpdate } from '@services/reminder/reminderQuery';
import { expenseTypeOptions, serviceTypeOptions } from '@utils/optionsItemsUtils';
import EmptyParking from '@pages/vehicles/EmptyParking';
import PersianDatePicker from '@components/persian-datepicker/PersianDatePicker';
import ReminderDelete from './ReminderDelete';
//#endregion

//#region Component
const ReminderUpdate: React.FC = () => {
  const navigate = useNavigate();
  const { t, language } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { emptyParking } = useVehicleContext();
  const { setNavigationVisible } = useNavigationBarContext();
  const [historyType, setHistoryType] = useState<HistoryType>('Notification');
  const [reminderType, setReminderType] = useState<ReminderType>('OneTime');
  const [form] = Form.useForm<ReminderUpdateDto>();

  // query
  const { mutate: update, isPending } = useReminderUpdate();
  const { data: dataReminder, isFetching } = useReminderById(true, id!);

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
    setTitle(t('reminderForm.titleEdit'));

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
        const payload: ReminderUpdateDto = {
          ...values,
          id: id!,
          type: reminderType as ReminderType,
          historyType: historyType,
          targetDate: values.targetDate ? dayjs(values.targetDate).toISOString() : undefined,
        };

        update(payload, {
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

  // populate form when data loaded
  useEffect(() => {
    if (dataReminder?.success && dataReminder.data) {
      const r = dataReminder.data;
      setHistoryType(r.historyType);
      setReminderType(r.type as ReminderType);
      form.setFieldsValue({
        title: r.title,
        type: r.type,
        historyType: r.historyType,
        serviceType: r.serviceType ?? undefined,
        expenseType: r.expenseType ?? undefined,
        targetKm: r.targetKm,
        targetDate: r.targetDate ? dayjs(r.targetDate).toISOString() : undefined,
        intervalKm: r.intervalKm,
        intervalDays: r.intervalDays,
        note: (r as any).note ?? undefined,
      });
    }
  }, [dataReminder]);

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
          name='historyType'
          rules={[{ required: true, message: t('message.required') }]}
        >
          <Select
            options={historyTypeOptions}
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

            {language == 'en' ? (
              <Form.Item
                label={t('reminderForm.byDate')}
                name='targetDate'
                rules={[{ required: true, message: t('message.required') }]}
              >
                <DatePicker
                  style={{ width: '50%' }}
                  placeholder={''}
                />
              </Form.Item>
            ) : (
              <Form.Item
                label={t('reminderForm.byDate')}
                name='targetDate'
                rules={[{ required: true, message: t('message.required') }]}
              >
                <PersianDatePicker
                  placeholder={''}
                  style={{ width: '50%' }}
                  onChange={value => form.setFieldValue('targetDate', value?.date?.toISOString())}
                />
              </Form.Item>
            )}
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
          loading={isPending || isFetching}
        >
          {t('message.save')}
        </Button>
      </Form>

      <Divider orientation='horizontal'>{t('reminderForm.actionSection')}</Divider>

      <ReminderDelete id={id!} />
    </>
  );
};

export default ReminderUpdate;
//#endregion
