import React, { useState, useEffect } from 'react';
import { Button, Modal, Radio, Flex } from 'antd';
import type { VehicleItem } from '@shared/dist';
import { useVehicleDefaultUpdate } from '@services/vehicle/vehicleQuery';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useVehicleContext } from './VehicleContext';
import { useNavigate } from 'react-router';
import { appRoute } from '@utils/appRouter';

const DEFAULT_VEHICLE_KEY = 'default-vehicle';

export const SelectVehicle: React.FC = () => {
  const { vehicles, defaultVehicle, isLoading } = useVehicleContext();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState<VehicleItem | undefined>(undefined);

  // queries
  const { mutate: save, isPending } = useVehicleDefaultUpdate();

  useEffect(() => {
    const storedVehicle = localStorage.getItem(DEFAULT_VEHICLE_KEY);
    if (storedVehicle) {
      try {
        setSelected(JSON.parse(storedVehicle));
      } catch (e) {
        console.error('Failed to parse stored vehicle from localStorage', e);
        localStorage.removeItem(DEFAULT_VEHICLE_KEY);
      }
    }

    if (defaultVehicle) {
      setSelected(defaultVehicle);
    }
  }, [defaultVehicle]);

  const handleChange = (vehicleId: any) => {
    const item = vehicles?.find(m => m.id === vehicleId);
    if (item) {
      setSelected(item);
      localStorage.setItem(DEFAULT_VEHICLE_KEY, JSON.stringify(item));
      save({ id: item.id });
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
          <span>{selected?.name || t('vehicleSwitcher.empty')}</span>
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
          value={selected?.id}
          style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 16, marginTop: 10 }}
          options={vehicles?.filter(m => m.disabled == false).map(m => ({ value: m.id, label: m.name }))}
        />
      </Modal>
    </>
  );
};
