import React, { useEffect } from 'react';
import { Button, Form } from 'antd';
import { useNavigate } from 'react-router';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useNavigationBarContext } from '@components/navigation-bar/NavigationContext';
import { ArrowIcon } from '@assets/icons/ArrowIcon';
import { appRoute } from '@utils/appRouter';
import { VehicleExpenseForm } from '@shared/dist';
import { showMessage } from '@utils/commonUtils';
import { SelectVehicle } from '@components/select-vehicle/SelectVehicle';
import { useVehicleContext } from '@components/select-vehicle/VehicleContext';
import { useVehicleExpenseCreate } from '@services/expense/expenseQuery';
import EmptyParking from '../EmptyParking';
import ExpenseFormItems from './ExpenseFormItems';

const ExpenseCreate: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { emptyParking } = useVehicleContext();
  const { setNavigationVisible } = useNavigationBarContext();

  const [form] = Form.useForm<VehicleExpenseForm>();

  // query
  const { mutate: save, isPending } = useVehicleExpenseCreate();

  // Effect
  useEffect(() => {
    setNavigationVisible(false);

    return () => setNavigationVisible(true);
  }, []);

  useEffect(() => {
    setTitle(t('expenseCreate.title'));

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
        loading={isPending}
        onClick={handleSave}
      >
        {t('message.save')}
      </Button>
    );
  }, [isPending]);

  const handleSave = () => {
    form
      .validateFields()
      .then(values => {
        console.log(values);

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
        <ExpenseFormItems
          form={form}
          editMode={false}
        />
      </Form>
    </>
  );
};

export default ExpenseCreate;
