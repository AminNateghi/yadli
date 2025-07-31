import {
  BaseResponse,
  IRequestVehicle,
  IResponseUserVehicles,
  IResponseVehicle,
  IVehicle,
  IVehicleUpdate,
} from '@shared/dist';
import api from '../../utils/httpClient';

import { useMutation, useQuery } from '@tanstack/react-query';
import { queryClient } from '@utils/queryClient';

const serviceName = 'vehicle';

const endPoint = {
  list: serviceName + '/list',
  create: serviceName + '/create',
  update: serviceName + '/update',
  details: serviceName + '/details',
  delete: serviceName,
  disabled: serviceName + '/disabled',
};

export const useVehicles = () =>
  useQuery({
    queryKey: ['vehicles'],
    queryFn: () => api.get<IResponseUserVehicles[]>(endPoint.list).json(),
  });

export const useVehicleCreate = () =>
  useMutation({
    mutationFn: (payload: IVehicle) => api.post<BaseResponse<string>>(endPoint.create, { json: payload }).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicles'] });
    },
  });

export const useVehicleUpdate = () =>
  useMutation({
    mutationFn: (payload: IVehicleUpdate) => api.patch(endPoint.update, { json: payload }).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicles'] });
    },
  });

export const useVehicleDetails = (enabled: boolean, id: string) =>
  useQuery({
    queryKey: ['vehicle-details', id],
    queryFn: () => api.get<IResponseVehicle>(endPoint.details, { searchParams: { id } }).json(),
    enabled,
  });

export const useVehicleDelete = () =>
  useMutation({
    mutationFn: (payload: IRequestVehicle) => api.delete(endPoint.delete, { searchParams: { ...payload } }).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicles'] });
    },
  });

export const useVehicleDisabled = () =>
  useMutation({
    mutationFn: (payload: IRequestVehicle) => api.patch(endPoint.disabled, { searchParams: { ...payload } }).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicles'] });
    },
  });
