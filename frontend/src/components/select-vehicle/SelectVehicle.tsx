import React, { useState, useEffect } from 'react';
import { Button, Modal, Radio, Flex } from 'antd';
import type { VehicleItem } from '@shared/dist';
import { useVehicleDefaultUpdate, useVehicles } from '@services/vehicle/vehicleQuery';
import { useTranslation } from '@components/language-switcher/useTranslation';
import { useNavigateFunction } from '@utils/navigation';
import { appRoute } from '@utils/appRouter';

const DEFAULT_VEHICLE_KEY = 'default-vehicle';

export const SelectVehicle: React.FC = () => {
  const navigate = useNavigateFunction();
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState<VehicleItem | undefined>(undefined);

  // queries
  const { data, isFetching } = useVehicles();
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
  }, []);

  useEffect(() => {
    if (!data) {
      // if data dose not exist
      localStorage.removeItem('DEFAULT_VEHICLE_KEY');
      navigate(appRoute.page.emptyParking);
    }
    if (data?.defaultVehicle) {
      setSelected(data.defaultVehicle);
    }
  }, [data]);

  const handleChange = (vehicleId: any) => {
    const item = data?.vehicles?.find(m => m.id === vehicleId);
    if (item) {
      setSelected(item);
      localStorage.setItem(DEFAULT_VEHICLE_KEY, JSON.stringify(item));
      save({ id: item.id });
      setVisible(false);
    }
  };

  return (
    <>
      <Button
        loading={isFetching || isPending}
        block
        type='dashed'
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
        title={t('vehicleSwitcher.chooseOne')}
        open={visible}
        onCancel={() => {
          setVisible(false);
        }}
        footer={null}
        destroyOnHidden
      >
        <Radio.Group
          onChange={ev => handleChange(ev.target.value)}
          value={selected?.id}
          style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 16 }}
          options={data?.vehicles?.filter(m => m.disabled == false).map(m => ({ value: m.id, label: m.name }))}
        />
      </Modal>
    </>
  );
};
