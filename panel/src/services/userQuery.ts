import { useQuery } from '@tanstack/react-query';
import api from '@utils/httpClient';

const serviceName = 'user';

const endPoint = {
  url: serviceName,
  count: serviceName + '/count',
};

export const usePanelUserCount = (enabled: boolean) =>
  useQuery({
    queryKey: ['users-count'],
    queryFn: () => api.get<number>(endPoint.count).json(),
    enabled,
  });
