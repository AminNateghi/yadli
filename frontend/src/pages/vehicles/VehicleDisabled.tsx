import React from 'react';
import { Modal, Button, Typography, Space, message } from 'antd';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useVehicleDisabled } from '@services/vehicle/vehicleQuery';
import { useNavigateFunction } from '@utils/navigation';
import { showMessage } from '@utils/commonUtils';
import { appRoute } from '@utils/appRouter';

interface Props {
  id: string;
  disabled: boolean;
}

const VehicleDisabled: React.FC<Props> = ({ id, disabled }) => {
  const { t } = useTranslation();
  const [modal, contextHolder] = Modal.useModal();
  const { mutate: serviceDelete, isPending } = useVehicleDisabled();
  const navigate = useNavigateFunction();

  const showConfirm = () => {
    modal.confirm({
      content: (
        <Space direction='vertical'>
          <Typography.Text>{t('vehicleDelete.deleteMessage')}</Typography.Text>
          <Typography.Text type='secondary'>{t('vehicleDelete.deleteSubMessage')}</Typography.Text>
        </Space>
      ),

      okText: t('message.yes'),
      cancelText: t('message.no'),
      okType: 'danger',
      okButtonProps: { disabled: isPending },
      onOk: () => {
        return new Promise<void>(async (resolve, reject) => {
          const b = await serviceDelete(
            { id },
            {
              onSuccess: () => {
                message.success(t('vehicleDelete.deleteSuccess'))
                resolve();
                navigate(appRoute.page.vehicles);
                // showMessage({ content: t('vehicleDelete.deleteSuccess'), status: 'success' });
              },
              onError: () => {
                reject();
                Modal.destroyAll();
              },
            }
          );
          
          console.log(b);
          message.success(t('vehicleDelete.deleteSuccess'))
          
        });
      },
    });
  };

  return (
    <>
      <Button
        variant='outlined'
        color='danger'
        onClick={showConfirm}
      >
        {t('vehicleDelete.delete')}
      </Button>

      {contextHolder}
    </>
  );
};

export default VehicleDisabled;
