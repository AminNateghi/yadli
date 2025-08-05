import { BaseResponse, VehicleLastFuelResponse } from '@shared/dist';
import api from '../../utils/httpClient';
import { useQuery } from '@tanstack/react-query';

const serviceName = 'history';

const endPoint = {
  lastOdometer: serviceName + '/last-odometer',
  lastFuel: serviceName + '/last-fuel',
};

export const useVehicleLastOdometer = (enabled: boolean) =>
  useQuery({
    queryKey: ['last-odometer'],
    queryFn: () => api.get<number>(endPoint.lastOdometer).json(),
    enabled,
  });

export const useVehicleLastFuel = (enabled: boolean) =>
  useQuery({
    queryKey: ['last-fuel'],
    queryFn: () => api.get<BaseResponse<VehicleLastFuelResponse>>(endPoint.lastFuel).json(),
    enabled,
  });
