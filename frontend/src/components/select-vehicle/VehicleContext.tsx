import { useTranslation } from '@components/language-switcher/useTranslation';
import { useVehicles } from '@services/vehicle/vehicleQuery';
import { VehicleItem } from '@shared/dist';
import { Button, Result, Spin } from 'antd';
import React, { createContext, useState, useContext, useEffect } from 'react';

type VehicleContextType = {
  defaultVehicle: VehicleItem | null;
  setDefaultVehicle: (vehicle: VehicleItem) => void;
  emptyParking: boolean;
  setEmptyParking: (status: boolean) => void;
  vehicles: VehicleItem[];
  isLoading: boolean;
};

const VehicleContext = createContext<VehicleContextType | undefined>(undefined);

export const useVehicleContext = () => {
  const context = useContext(VehicleContext);
  if (!context) {
    throw new Error('useVehicleContext must be used within a VehicleContext');
  }
  return context;
};

export const VehicleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { t } = useTranslation();
  const [defaultVehicle, setDefaultVehicle] = useState<VehicleItem | null>(null);
  const [emptyParking, setEmptyParking] = useState<boolean>(true);
  const [vehicles, setVehicles] = useState<VehicleItem[]>([]);

  // queries
  const { data, isFetching, error } = useVehicles();

  useEffect(() => {
    if (data?.vehicles?.length! > 0) {
      setEmptyParking(false);
      setVehicles(data?.vehicles!);
    } else {
      setEmptyParking(true);
      setVehicles([]);
      localStorage.removeItem('DEFAULT_VEHICLE_KEY');
    }

    if (data?.defaultVehicle) {
      setDefaultVehicle(data?.defaultVehicle);
    } else {
      setDefaultVehicle(null);
    }
  }, [data]);

  if (error)
    return (
      <>
        <Result
          status={'error'}
          title={t('message.noConnectionTitle')}
          subTitle={t('message.noConnectionDescription')}
          extra={<Button onClick={() => window.location.reload()}>{t('message.noConnectionRefreshButton')}</Button>}
        />
      </>
    );

  return (
    <VehicleContext.Provider
      value={{
        defaultVehicle,
        setDefaultVehicle,
        emptyParking,
        setEmptyParking,
        vehicles,
        isLoading: isFetching,
      }}
    >
      <Spin spinning={isFetching}>{children}</Spin>
    </VehicleContext.Provider>
  );
};
