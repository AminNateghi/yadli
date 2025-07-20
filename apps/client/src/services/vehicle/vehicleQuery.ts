import api from '../../utils/httpClient';
import { IResponseUserVehicles, IResponseVehicle, IVehicle, IVehicleUpdate } from '../../../../domain/src';
import { useMutation, useQuery } from '@tanstack/react-query';

const serviceName = 'vehicle';

const endPoint = {
  list: serviceName + '/list',
  create: serviceName + '/create',
  update: serviceName + '/update',
  details: serviceName + '/details',
  delete: serviceName + '/delete',
};

export const useVehicles = () =>
  useQuery({
    queryKey: ['vehicles'],
    queryFn: () => api.get<IResponseUserVehicles[]>(endPoint.list).json(),
  });

export const useVehicleCreate = () =>
  useMutation({
    mutationFn: (payload: IVehicle) => api.post(endPoint.create, { json: payload }).json(),
  });

export const useVehicleUpdate = () =>
  useMutation({
    mutationFn: (payload: IVehicleUpdate) => api.patch(endPoint.update, { json: payload }).json(),
  });

export const useVehicleDetails = (enabled: boolean, id: string) =>
  useQuery({
    queryKey: ['vehicle-details', id],
    queryFn: () => api.get<IResponseVehicle>(endPoint.details, { searchParams: { id } }).json(),
    enabled,
  });

export const useVehicleDelete = () =>
  useMutation({
    mutationFn: (id: string) => api.delete(endPoint.delete, { json: id }).json(),
  });
