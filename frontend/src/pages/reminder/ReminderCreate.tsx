//#region Imports
import React, { useEffect, useState } from 'react';
import { Button, DatePicker, Form, Input, InputNumber, Select } from 'antd';
import { useLocation, useNavigate } from 'react-router';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useNavigationBarContext } from '@components/navigation-bar/NavigationContext';
import { ArrowIcon } from '@assets/icons/ArrowIcon';
import { appRoute } from '@utils/appRouter';
import { ExpenseType, HistoryType, ReminderCreateDto, ReminderType, ServiceType } from '@shared/dist';
import { showMessage } from '@utils/commonUtils';
import { SelectVehicle } from '@components/select-vehicle/SelectVehicle';
import { useVehicleContext } from '@components/select-vehicle/VehicleContext';
import { useReminderCreate } from '@services/reminderQuery';
import {
  expenseTypeOptions,
  historyTypeOptions,
  reminderRepeatTypeOptions,
  reminderTypeOptions,
  serviceTypeOptions,
} from '@utils/optionsItemsUtils';
import EmptyParking from '@pages/vehicles/EmptyParking';
import ReminderServiceSuggestion from './ReminderServiceSuggestion';
import ServiceTypeTires from '@components/service-type-tires/ServiceTypeTires';
import { DATE_FORMAT, REGEX_SEPARATE_NUMBER, REGEX_SEPARATE_SIGN } from '@utils/_constant';
import PersianDatePicker from '@components/persian-datepicker/PersianDatePicker';
//#endregion

export interface ReminderState {
  historyType: HistoryType;
  serviceType?: ServiceType;
  expenseType?: ExpenseType;
}

//#region Component
const ReminderCreate: React.FC = () => {
  const navigate = useNavigate();
  const { t, language } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { emptyParking } = useVehicleContext();
  const { setNavigationVisible } = useNavigationBarContext();
  const [historyType, setHistoryType] = useState<HistoryType>('Notification');
  const [serviceType, setServiceType] = useState<ServiceType>();
  const [reminderType, setReminderType] = useState<ReminderType>('OneTime');
  const [form] = Form.useForm<ReminderCreateDto>();
  const location = useLocation();

  // query
  const { mutate: save, isPending } = useReminderCreate();

  // Effect
  useEffect(() => {
    setTitle(t('reminderForm.titleCreate'));

    setLeftButtons(
      <Button
        type='link'
        onClick={() => navigate(appRoute.page.reminders)}
        icon={<ArrowIcon rotate={language == 'en' ? 180 : 0} />}
      />
    );
    setRightButtons(<></>);

    setNavigationVisible(false);

    setHistoryType('Notification');
    form.setFieldValue('historyType', 'Notification');
    setReminderType('OneTime');
    form.setFieldValue('type', 'OneTime');

    if (location) {
      const selectedState = location.state;
      const state: ReminderState | undefined =
        typeof selectedState === 'string' ? JSON.parse(selectedState) : (selectedState as ReminderState);

      if (state) {
        form.setFieldValue('historyType', state.historyType);
        setHistoryType(state.historyType);
        form.setFieldValue('serviceType', state.serviceType);
        setServiceType(state.serviceType);
        form.setFieldValue('expenseType', state.expenseType);
      }
    }

    return () => setNavigationVisible(true);
  }, [location]);

  const handleSave = () => {
    form
      .validateFields()
      .then(values => {
        const payload: ReminderCreateDto = {
          ...values,
          type: reminderType as ReminderType,
          historyType: values.historyType,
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
      <ReminderServiceSuggestion serviceType={serviceType!} />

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
            options={historyTypeOptions(t)}
            onChange={value => setHistoryType(value)}
          />
        </Form.Item>

        {historyType === 'Service' && (
          <>
            <Form.Item
              label={t('serviceForm.serviceType')}
              name={'serviceType'}
            >
              <Select
                options={serviceTypeOptions(t)}
                onChange={value => setServiceType(value)}
              />
            </Form.Item>

            <ServiceTypeTires serviceType={serviceType!} />
          </>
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
            options={reminderTypeOptions(t)}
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
              <InputNumber
                style={{ width: '100%' }}
                precision={0}
                formatter={value => `${value}`.replace(REGEX_SEPARATE_NUMBER, ',')}
                parser={value => value?.replace(REGEX_SEPARATE_SIGN, '') as unknown as number}
              />
            </Form.Item>
            {language == 'en' ? (
              <Form.Item
                label={t('reminderForm.byDate')}
                name='targetDate'
              >
                <DatePicker
                  style={{ width: '100%' }}
                  placeholder=''
                  format={DATE_FORMAT}
                />
              </Form.Item>
            ) : (
              <Form.Item
                label={t('reminderForm.byDate')}
                name='targetDate'
              >
                <PersianDatePicker onChange={value => form.setFieldValue('targetDate', value?.date.toISOString())} />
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
              <InputNumber style={{ width: '100%' }} />
            </Form.Item>

            <Form.Item
              label={t('reminderForm.byTime')}
              name='intervalDays'
            >
              <Select
                options={reminderRepeatTypeOptions(t)}
                style={{ width: '100%' }}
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
