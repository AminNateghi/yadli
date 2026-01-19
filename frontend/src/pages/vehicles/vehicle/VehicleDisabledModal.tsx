import React from 'react';
import { Modal, Button, Typography, Space, Flex } from 'antd';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useVehicleDisabled } from '@services/vehicle/vehicleQuery';
import { useNavigateFunction } from '@utils/navigationUtils';
import { showMessage } from '@utils/commonUtils';
import { appRoute } from '@utils/appRouter';

interface Props {
  id: string;
  status: boolean;
}

const VehicleDisabledModal: React.FC<Props> = ({ id, status }) => {
  const { t } = useTranslation();
  const [modal, contextHolder] = Modal.useModal();
  const { mutate: save, isPending } = useVehicleDisabled();
  const navigate = useNavigateFunction();

  const showConfirm = () => {
    modal.confirm({
      content: (
        <Space orientation='vertical'>
          <Typography.Text>{status ? t('vehicleEnable.message') : t('vehicleDisable.message')}</Typography.Text>
          {!status && <Typography.Text type='secondary'>{t('vehicleDisable.subMessage')}</Typography.Text>}
        </Space>
      ),

      okText: t('message.yes'),
      cancelText: t('message.no'),
      okType: 'danger',
      okButtonProps: { disabled: isPending },
      onOk: () => {
        return new Promise<void>(async (resolve, reject) => {
          save(
            { id },
            {
              onSuccess: () => {
                showMessage({
                  content: status ? t('vehicleEnable.success') : t('vehicleDisable.success'),
                  status: 'success',
                });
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
      <Typography.Text>{status ? t('vehicleEnable.label') : t('vehicleDisable.label')}</Typography.Text>
      <Button
        variant='outlined'
        color={status ? 'cyan' : 'geekblue'}
        onClick={showConfirm}
      >
        {status ? t('vehicleEnable.title') : t('vehicleDisable.title')}
      </Button>

      {contextHolder}
    </Flex>
  );
};

export default VehicleDisabledModal;
