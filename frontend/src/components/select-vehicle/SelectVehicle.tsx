import React, { useState } from 'react';
import { Button, Modal, Radio, Flex } from 'antd';
import { useVehicleDefaultUpdate } from '@services/vehicle/vehicleQuery';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useVehicleContext } from './VehicleContext';
import { useNavigate } from 'react-router';
import { appRoute } from '@utils/appRouter';

export const SelectVehicle: React.FC = () => {
  const { vehicles, defaultVehicle, setDefaultVehicle, isLoading } = useVehicleContext();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);

  // queries
  const { mutateAsync: save, isPending } = useVehicleDefaultUpdate();

  const handleChange = async (vehicleId: any) => {
    const item = vehicles?.find(m => m.id === vehicleId);
    if (item) {
      setDefaultVehicle(item);
      await save({ id: item.id });
      setVisible(false);
    }
  };

  const handleCreate = () => {
    navigate(appRoute.page.vehicleCreate);
  };

  return (
    <>
      <Button
        loading={isLoading || isPending}
        block
        color='default'
        variant='outlined'
        onClick={() => setVisible(true)}
        style={{ marginBottom: '1rem' }}
      >
        <Flex
          justify='space-between'
          style={{ width: '100%' }}
        >
          <span>{t('vehicleSwitcher.selected')}</span>
          <span>{defaultVehicle?.name || t('vehicleSwitcher.empty')}</span>
        </Flex>
      </Button>

      <Modal
        title={
          <Flex
            align='center'
            justify='space-between'
          >
            {t('vehicleSwitcher.chooseOne')}
            <Button onClick={handleCreate}>{t('withoutVehicle.add')}</Button>
          </Flex>
        }
        open={visible}
        onCancel={() => {
          setVisible(false);
        }}
        closeIcon={null}
        footer={null}
        destroyOnHidden
      >
        <Radio.Group
          onChange={ev => handleChange(ev.target.value)}
          value={defaultVehicle?.id}
          style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 16, marginTop: 10 }}
          options={vehicles?.filter(m => m.disabled == false).map(m => ({ value: m.id, label: m.name }))}
        />
      </Modal>
    </>
  );
};
