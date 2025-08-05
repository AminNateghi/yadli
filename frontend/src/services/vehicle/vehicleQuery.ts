import {
  BaseResponse,
  VehicleRequest,
  UserVehiclesResponse,
  VehicleResponse,
  Vehicle,
  VehicleUpdate,
} from '@shared/dist';
import api from '../../utils/httpClient';
import { useMutation, useQuery } from '@tanstack/react-query';
import { queryClient } from '@utils/queryClient';

const serviceName = 'vehicle';

const endPoint = {
  url: serviceName,
  details: serviceName + '/{id}',
  disabled: serviceName + '/disabled',
  default: serviceName + '/default',
};

export const useVehicles = () =>
  useQuery({
    queryKey: ['vehicles'],
    queryFn: () => api.get<UserVehiclesResponse[]>(endPoint.url).json(),
  });

export const useVehicleCreate = () =>
  useMutation({
    mutationFn: (payload: Vehicle) => api.post<BaseResponse<string>>(endPoint.url, { json: payload }).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicles'] });
    },
  });

export const useVehicleUpdate = () =>
  useMutation({
    mutationFn: (payload: VehicleUpdate) => api.patch(endPoint.url, { json: payload }).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicles'] });
    },
  });

export const useVehicleDetails = (enabled: boolean, id: string) =>
  useQuery({
    queryKey: ['vehicle-details', id],
    queryFn: () => api.get<VehicleResponse>(endPoint.details.replace('{id}', id)).json(),
    enabled,
  });

export const useVehicleDelete = () =>
  useMutation({
    mutationFn: (payload: VehicleRequest) => api.delete(endPoint.url, { searchParams: { ...payload } }).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicles'] });
    },
  });

export const useVehicleDisabled = () =>
  useMutation({
    mutationFn: (payload: VehicleRequest) => api.patch(endPoint.disabled, { searchParams: { ...payload } }).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicles'] });
    },
  });

export const useVehicleDefault = () =>
  useMutation({
    mutationFn: (payload: VehicleRequest) => api.post(endPoint.default, { searchParams: { ...payload } }).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['last-odometer'] });
      queryClient.invalidateQueries({ queryKey: ['last-fuel'] });
      queryClient.invalidateQueries({ queryKey: ['vehicle-history'] });
    },
  });
