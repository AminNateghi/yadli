import React from 'react';
import { Modal, Button, Typography, Space, Flex } from 'antd';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useNavigateFunction } from '@utils/navigationUtils';
import { showMessage } from '@utils/commonUtils';
import { appRoute } from '@utils/appRouter';
import { useExpenseDelete } from '@services/expense/expenseQuery';

interface Props {
  id: string;
}

const ExpenseDeleteModal: React.FC<Props> = ({ id }) => {
  const navigate = useNavigateFunction();
  const { t } = useTranslation();
  const [modal, contextHolder] = Modal.useModal();

  // query
  const { mutateAsync: serviceDelete, isPending } = useExpenseDelete();

  const showConfirm = () => {
    modal.confirm({
      content: (
        <Space orientation='vertical'>
          <Typography.Text>{t('expenseForm.deleteConfirmMessage')}</Typography.Text>
        </Space>
      ),

      okText: t('message.yes'),
      cancelText: t('message.no'),
      okType: 'danger',
      okButtonProps: { disabled: isPending },
      onOk: () => {
        return new Promise<void>((resolve, reject) => {
          serviceDelete(
            { id },
            {
              onSuccess: () => {
                showMessage({ content: t('message.toastDelete'), status: 'success' });
                resolve();
                navigate(appRoute.tab.timeline);
              },
              onError: () => {
                reject();
                Modal.destroyAll();
              },
            }
          );
        });
      },
    });
  };

  return (
    <Flex
      align='center'
      justify='space-between'
    >
      <Typography.Text>{t('expenseForm.deleteLabel')}</Typography.Text>
      <Button
        variant='outlined'
        color='danger'
        onClick={showConfirm}
      >
        {t('expenseForm.deleteTitle')}
      </Button>

      {contextHolder}
    </Flex>
  );
};

export default ExpenseDeleteModal;
