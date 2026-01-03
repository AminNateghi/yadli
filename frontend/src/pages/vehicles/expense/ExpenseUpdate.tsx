import React, { useEffect } from 'react';
import { Button, Divider, Form, Space } from 'antd';
import { useNavigate, useParams } from 'react-router';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useHeaderBarContext } from '@components/header-bar/HeaderBarContext';
import { useNavigationBarContext } from '@components/navigation-bar/NavigationContext';
import { ArrowIcon } from '@assets/icons/ArrowIcon';
import { appRoute } from '@utils/appRouter';
import { VehicleExpenseForm } from '@shared/dist';
import { showMessage } from '@utils/commonUtils';
import { SelectVehicle } from '@components/select-vehicle/SelectVehicle';
import { useVehicleContext } from '@components/select-vehicle/VehicleContext';
import { useVehicleExpenseById, useVehicleExpenseUpdate } from '@services/expense/expenseQuery';
import EmptyParking from '../EmptyParking';
import ExpenseFormItems from './ExpenseFormItems';
import ExpenseDeleteModal from './ExpenseDeleteModal';

const ExpenseUpdate: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { setTitle, setLeftButtons, setRightButtons } = useHeaderBarContext();
  const { emptyParking } = useVehicleContext();
  const { setNavigationVisible } = useNavigationBarContext();
  const { id } = useParams<{ id: string }>();

  const [form] = Form.useForm<VehicleExpenseForm>();

  // query
  const { mutate: save, isPending } = useVehicleExpenseUpdate();
  const { data: dataSource, isFetching } = useVehicleExpenseById(true, id!);

  // Effect
  useEffect(() => {
    setNavigationVisible(false);
    return () => setNavigationVisible(true);
  }, []);

  useEffect(() => {
    if (dataSource?.success) {
      form.setFieldsValue({ ...dataSource.data });
    }
  }, [dataSource]);

  useEffect(() => {
    setTitle(t('expenseUpdate.title'));

    setLeftButtons(
      <Button
        type='link'
        onClick={() => navigate(appRoute.tab.timeline)}
        icon={<ArrowIcon />}
      />
    );

    setRightButtons(<></>);
  }, []);

  const handleSave = () => {
    form
      .validateFields()
      .then(values => {
        save(
          { ...values, id: dataSource?.data?.id },
          {
            onSuccess(res) {
              if (res.success) {
                showMessage({ content: t('message.toastSave'), status: 'success' });
                navigate(appRoute.tab.timeline);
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
        <ExpenseFormItems
          form={form}
          editMode={true}
        />

        <Button
          block
          type='primary'
          loading={isPending || isFetching}
          onClick={handleSave}
        >
          {t('message.save')}
        </Button>
      </Form>

      <Divider orientation='horizontal'>{t('vehicleUpdate.actionSection')}</Divider>

      <Space
        orientation='vertical'
        style={{ width: '100%' }}
      >
        <ExpenseDeleteModal id={id!} />
      </Space>
    </>
  );
};

export default ExpenseUpdate;
