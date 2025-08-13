import React, { useEffect } from 'react';
import { Button, Form } from 'antd';
import { useNavigate, useParams } from 'react-router';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useNavigationBarContext } from '@components/navigation-bar/NavigationContext';
import { ArrowIcon } from '@assets/icons/ArrowIcon';
import { appRoute } from '@utils/appRouter';
import { VehicleExpenseRequest } from '@shared/dist';
import { showMessage } from '@utils/commonUtils';
import { SelectVehicle } from '@components/select-vehicle/SelectVehicle';
import { useVehicleContext } from '@components/select-vehicle/VehicleContext';
import { useVehicleExpenseById, useVehicleExpenseCreate } from '@services/expense/expenseQuery';
import EmptyParking from '../EmptyParking';
import ExpenseFormItems from './ExpenseFormItems';
import { useJalaliLocaleListener } from 'antd-jalali-fixed';
import dayjs from 'dayjs';

const ExpenseUpdate: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { emptyParking } = useVehicleContext();
  const { setNavigationVisible } = useNavigationBarContext();
  const { id } = useParams<{ id: string }>();

  const [form] = Form.useForm<VehicleExpenseRequest>();

  useJalaliLocaleListener();

  // query
  const { data: dataSource, isFetching } = useVehicleExpenseById(true, id!);
  const { mutate: save, isPending } = useVehicleExpenseCreate();

  // Effect
  useEffect(() => {
    setNavigationVisible(false);
    return () => setNavigationVisible(true);
  }, []);

  useEffect(() => {
    if (dataSource?.status == 200) {
      form.setFieldsValue({ ...dataSource.data });
    }
  }, [dataSource]);

  useEffect(() => {
    setTitle(t('expenseUpdate.title'));

    setLeftButtons(
      <Button
        type='link'
        onClick={() => navigate(appRoute.tab.timeline)}
        icon={<ArrowIcon rotate={90} />}
      />
    );

    setRightButtons(
      <Button
        type='primary'
        loading={isPending || isFetching}
        onClick={handleSave}
      >
        {t('message.save')}
      </Button>
    );
  }, [isFetching, isPending]);

  const handleSave = () => {
    form
      .validateFields()
      .then(values => {
        save(
          { ...values },
          {
            onSettled() {
              showMessage({ content: t('message.toastSave'), status: 'success' });
              navigate(appRoute.tab.timeline);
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

  return (
    <>
      <SelectVehicle />

      <Form
        form={form}
        layout='horizontal'
        requiredMark={false}
        labelCol={{ xs: { span: 6 }, sm: { span: 6 } }}
        wrapperCol={{ xs: { span: 18 }, sm: { span: 18 } }}
      >
        {}
        <ExpenseFormItems form={form} />
      </Form>
    </>
  );
};

export default ExpenseUpdate;
