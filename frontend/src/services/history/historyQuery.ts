import api from '../../utils/httpClient';
import { useQuery } from '@tanstack/react-query';

const serviceName = 'history';

const endPoint = {
  lastOdometer: serviceName + '/last-odometer',
};

export const useVehicleLastOdometer = (enabled: boolean) =>
  useQuery({
    queryKey: ['last-odometer'],
    queryFn: () => api.get<number>(endPoint.lastOdometer).json(),
    enabled,
  });
