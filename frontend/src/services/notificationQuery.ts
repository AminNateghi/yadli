import api from '@utils/httpClient';
import { useMutation, useQuery } from '@tanstack/react-query';
import { BaseResponse, ById, NotificationDto } from '@shared/dist';
import { queryClient } from '@utils/queryClient';

const serviceName = 'notification';
const endpoint = {
  url: serviceName,
  markAsRead: serviceName + '/mark-as-read',
  markAllAsRead: serviceName + '/mark-all-as-read',
  deleteAll: serviceName + '/delete-all',
};

export const useNotifications = (enabled: boolean) =>
  useQuery({
    queryKey: ['notification'],
    queryFn: () => api.get<BaseResponse<NotificationDto[]>>(endpoint.url).json(),
    enabled,
  });

export const useNotificationMarkAsRead = () =>
  useMutation({
    mutationFn: (payload: ById) => api.patch<BaseResponse<null>>(endpoint.markAsRead, { json: payload }).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['notification'] });
      queryClient.invalidateQueries({ queryKey: ['user-profile'] });
    },
  });

export const useNotificationMarkAllAsRead = () =>
  useMutation({
    mutationFn: () => api.patch<BaseResponse<null>>(endpoint.markAllAsRead).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['notification'] });
      queryClient.invalidateQueries({ queryKey: ['user-profile'] });
    },
  });

export const useNotificationDelete = () =>
  useMutation({
    mutationFn: (payload: ById) => api.delete<BaseResponse<null>>(endpoint.url, { json: payload }).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['notification'] });
      queryClient.invalidateQueries({ queryKey: ['user-profile'] });
    },
  });

export const useNotificationDeleteAll = () =>
  useMutation({
    mutationFn: () => api.delete<BaseResponse<null>>(endpoint.deleteAll).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['notification'] });
      queryClient.invalidateQueries({ queryKey: ['user-profile'] });
    },
  });
