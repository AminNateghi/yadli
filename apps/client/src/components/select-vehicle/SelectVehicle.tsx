import React, { useState, useEffect } from 'react';
import { Button, Space, Modal, Radio } from 'antd';
import { useVehicles } from '@services/vehicle/vehicleQuery';
import { IResponseUserVehicles } from '../../../../domain/src';
import { useTranslation } from '@components/language-switcher/useTranslation';

const DEFAULT_VEHICLE_KEY = 'default-vehicle';

export const SelectVehicle: React.FC = () => {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState<IResponseUserVehicles | undefined>(undefined);

  const { data, isFetching } = useVehicles();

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

  const handleChange = (e: any) => {
    const value = e.target.value;
    const item = data?.find(m => m.id === value);
    if (item) {
      setSelected(item);
      localStorage.setItem(DEFAULT_VEHICLE_KEY, JSON.stringify(item));
      setVisible(false);
    }
  };

  return (
    <>
      <Button
        loading={isFetching}
        block
        onClick={() => {
          setVisible(true);
        }}
      >
        {t('vehicleSwitcher.selected')} {selected?.name || t('vehicleSwitcher.empty')}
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
          onChange={handleChange}
          value={selected?.id}
          style={{ width: '100%' }}
        >
          <Space
            direction='vertical'
            style={{ width: '100%' }}
          >
            {data?.map(item => (
              <Radio
                key={item.id}
                value={item.id}
              >
                {item.name}
              </Radio>
            ))}
          </Space>
        </Radio.Group>
      </Modal>
    </>
  );
};
