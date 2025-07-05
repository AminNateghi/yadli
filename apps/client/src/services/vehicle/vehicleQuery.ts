import api from '../../utils/httpClient';
import { IResponseUserVehicles, IVehicle } from '../../../../domain/src';
import { useMutation, useQuery } from '@tanstack/react-query';

const serviceName = 'vehicle';

const endPoint = {
  list: serviceName + '/list',
  update: serviceName + '/create',
};

export const useVehicles = () =>
  useQuery({
    queryKey: ['vehicles'],
    queryFn: () => api.get<IResponseUserVehicles[]>(endPoint.list).json(),
  });

export const useVehicleCreate = () =>
  useMutation({
    mutationFn: (payload: IVehicle) => api.post(endPoint.update, { json: payload }).json(),
  });
