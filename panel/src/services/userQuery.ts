import { PanelUserCountDto, PanelUserDto } from '@shared/dist';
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
    queryFn: () => api.get<PanelUserCountDto>(endPoint.count).json(),
    enabled,
  });

export const usePanelUsers = (enabled: boolean) =>
  useQuery({
    queryKey: ['users'],
    queryFn: () => api.get<PanelUserDto[]>(endPoint.url).json(),
    enabled,
  });
