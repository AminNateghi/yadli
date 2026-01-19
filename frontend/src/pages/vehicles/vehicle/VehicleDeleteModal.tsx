import React from 'react';
import { Modal, Button, Typography, Space, Flex } from 'antd';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useVehicleDelete } from '@services/vehicle/vehicleQuery';
import { useNavigateFunction } from '@utils/navigationUtils';
import { showMessage } from '@utils/commonUtils';
import { appRoute } from '@utils/appRouter';

interface Props {
  id: string;
}

const VehicleDeleteModal: React.FC<Props> = ({ id }) => {
  const navigate = useNavigateFunction();
  const { t } = useTranslation();
  const [modal, contextHolder] = Modal.useModal();

  // query
  const { mutateAsync: serviceDelete, isPending } = useVehicleDelete();

  const showConfirm = () => {
    modal.confirm({
      content: (
        <Space orientation='vertical'>
          <Typography.Text>{t('vehicleDelete.message')}</Typography.Text>
          <Typography.Text type='secondary'>{t('vehicleDelete.subMessage')}</Typography.Text>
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
                showMessage({ content: t('vehicleDelete.success'), status: 'success' });
                resolve();
                navigate(appRoute.page.vehicles);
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
      <Typography.Text>{t('vehicleDelete.label')}</Typography.Text>
      <Button
        variant='outlined'
        color='danger'
        onClick={showConfirm}
      >
        {t('vehicleDelete.title')}
      </Button>

      {contextHolder}
    </Flex>
  );
};

export default VehicleDeleteModal;
