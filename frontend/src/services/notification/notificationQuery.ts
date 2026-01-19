import api from '@utils/httpClient';
import { useMutation, useQuery } from '@tanstack/react-query';
import { BaseResponse, ById, NotificationDto } from '@shared/dist';
import { queryClient } from '@utils/queryClient';
import { setNotificationBadge } from '@utils/authUtils';

const serviceName = 'notification';
const endpoint = {
  url: serviceName,
  markAsRead: serviceName + '/mark-as-read',
};

export const useNotifications = (enabled: boolean) =>
  useQuery({
    queryKey: ['notification'],
    queryFn: () => api.get<BaseResponse<NotificationDto[]>>(endpoint.url).json(),
    enabled,
    select: res => {
      let result = false;
      res.data?.forEach(item => {
        if (!item.isRead) result = true;
      });
      console.log('nf q', result);
      setNotificationBadge(result);

      return res;
    },
  });

export const useNotificationMarkAsRead = () =>
  useMutation({
    mutationFn: (payload: ById) => api.patch<BaseResponse<null>>(endpoint.markAsRead, { json: payload }).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['notification'] });
    },
  });

export const useNotificationDelete = () =>
  useMutation({
    mutationFn: (payload: ById) => api.delete<BaseResponse<null>>(endpoint.url, { json: payload }).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['notification'] });
    },
  });
