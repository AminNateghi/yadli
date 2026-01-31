import { PanelUserCountDto, PanelUserDto, PanelUserNotificationDto } from '@shared/dist';
import { useMutation, useQuery } from '@tanstack/react-query';
import api from '@utils/httpClient';

const serviceName = 'user';

const endPoint = {
  url: serviceName,
  count: serviceName + '/count',
  notification: serviceName + '/notification',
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

export const usePanelSendNotificationToUsers = () =>
  useMutation({
    mutationFn: (payload: PanelUserNotificationDto) =>
      api.post<boolean>(endPoint.notification, { json: payload }).json(),
  });
