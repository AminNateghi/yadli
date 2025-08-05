import { BaseResponse, HistoryResponse, VehicleLastFuelResponse } from '@shared/dist';
import api from '../../utils/httpClient';
import { useQuery } from '@tanstack/react-query';

const serviceName = 'history';

const endPoint = {
  history: serviceName,
  lastOdometer: serviceName + '/last-odometer',
  lastFuel: serviceName + '/last-fuel',
};

export const useVehicleHistory = (enabled: boolean) =>
  useQuery({
    queryKey: ['vehicle-history'],
    queryFn: () => api.get<HistoryResponse>(endPoint.history).json(),
    enabled,
  });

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
