import api from '../../utils/httpClient';
import { IResponseUserVehicles } from '../../../../domain/src';
import { useQuery } from '@tanstack/react-query';

const serviceName = 'vehicle';

const endPoint = {
  list: serviceName + '/list',
};

export const useVehicles = () =>
  useQuery({
    queryKey: ['vehicles'],
    queryFn: () => api.get<IResponseUserVehicles[]>(endPoint.list).json(),
  });
