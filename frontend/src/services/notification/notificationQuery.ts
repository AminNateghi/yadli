import { useQuery } from '@tanstack/react-query';
import { BaseResponse, NotificationDto } from '@shared/dist';
import api from '../../utils/httpClient';

const serviceName = 'notification';
const endpoint = {
  url: serviceName,
};

export const useNotifications = (enabled: boolean) =>
  useQuery({
    queryKey: ['notification'],
    queryFn: () => api.get<BaseResponse<NotificationDto[]>>(endpoint.url).json(),
    enabled,
  });
