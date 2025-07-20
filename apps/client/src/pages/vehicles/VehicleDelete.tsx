import React from 'react';
import { Modal, Button, Typography, Space } from 'antd';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useVehicleDelete } from '@services/vehicle/vehicleQuery';

interface Props {
  id: string;
}

const VehicleDelete: React.FC<Props> = ({ id }) => {
  const { t } = useTranslation();
  const [modal, contextHolder] = Modal.useModal();
  const { mutateAsync: serviceDelete, isPending } = useVehicleDelete();

  const showConfirm = () => {
    modal.confirm({
      content: (
        <Space direction='vertical'>
          <Typography.Text>{t('vehicleUpdate.deleteMessage')}</Typography.Text>
          <Typography.Text type='secondary'>{t('vehicleUpdate.deleteSubMessage')}</Typography.Text>
        </Space>
      ),

      okText: t('message.yes'),
      cancelText: t('message.no'),
      okType: 'danger',
      centered: true,
      okButtonProps: { disabled: isPending },
      onOk: () => {
        return new Promise<void>((resolve, reject) => {
          serviceDelete(id, {
            onSuccess: () => {
              resolve();
            },
            onError: () => {
              reject();
              Modal.destroyAll();
            },
          });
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
        {t('vehicleUpdate.delete')}
      </Button>

      {contextHolder}
    </>
  );
};

export default VehicleDelete;
