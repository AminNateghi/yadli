import {
  BaseResponse,
  HistoryResponse,
  VehicleLastExpenseResponse,
  VehicleLastFuelResponse,
  VehicleLastServiceResponse,
} from '@shared/dist';
import api from '../../utils/httpClient';
import { useQuery } from '@tanstack/react-query';

const serviceName = 'history';

const endpoint = {
  history: serviceName,
  lastOdometer: serviceName + '/last-odometer',
  lastFuel: serviceName + '/last-fuel',
  lastExpense: serviceName + '/last-expense',
  lastService: serviceName + '/last-service',
};

export const useVehicleHistory = (enabled: boolean) =>
  useQuery({
    queryKey: ['vehicle-history'],
    queryFn: () => api.get<HistoryResponse>(endpoint.history).json(),
    enabled,
  });

export const useVehicleLastOdometer = (enabled: boolean) =>
  useQuery({
    queryKey: ['last-odometer'],
    queryFn: () => api.get<number>(endpoint.lastOdometer).json(),
    enabled,
  });

export const useVehicleLastFuel = (enabled: boolean) =>
  useQuery({
    queryKey: ['last-fuel'],
    queryFn: () => api.get<BaseResponse<VehicleLastFuelResponse>>(endpoint.lastFuel).json(),
    enabled,
  });

export const useVehicleLastExpense = (enabled: boolean) =>
  useQuery({
    queryKey: ['last-expense'],
    queryFn: () => api.get<BaseResponse<VehicleLastExpenseResponse>>(endpoint.lastExpense).json(),
    enabled,
  });

export const useVehicleLastService = (enabled: boolean) =>
  useQuery({
    queryKey: ['last-service'],
    queryFn: () => api.get<BaseResponse<VehicleLastServiceResponse>>(endpoint.lastService).json(),
    enabled,
  });
