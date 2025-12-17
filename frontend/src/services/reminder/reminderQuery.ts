import { useMutation, useQuery } from '@tanstack/react-query';
import { BaseResponse, ReminderCreateDto, ReminderDto, ReminderListDto, ReminderUpdateDto } from '@shared/dist';
import api from '../../utils/httpClient';
import { queryClient } from '@utils/queryClient';

const serviceName = 'reminder';
const endpoint = {
  list: serviceName + '/list',
  create: serviceName,
  byId: serviceName,
};

export const useReminders = (enabled: boolean) =>
  useQuery({
    queryKey: ['reminders'],
    queryFn: () => api.get<BaseResponse<ReminderListDto[]>>(endpoint.list).json(),
    enabled,
  });

export const useReminderById = (enabled: boolean, id: string) =>
  useQuery({
    queryKey: ['reminder', id],
    queryFn: () => api.get<BaseResponse<ReminderDto>>(endpoint.byId, { searchParams: { id } }).json(),
    enabled,
  });

export const useReminderCreate = () =>
  useMutation({
    mutationFn: (payload: ReminderCreateDto) => api.post<BaseResponse<null>>(endpoint.create, { json: payload }).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['reminders'] });
    },
  });

export const useReminderUpdate = () =>
  useMutation({
    mutationFn: (payload: ReminderUpdateDto) => api.patch<BaseResponse<null>>(endpoint.byId, { json: payload }).json(),
    onSettled: (_data, _error, variables: any) => {
      queryClient.invalidateQueries({ queryKey: ['reminders'] });
      if (variables?.id) queryClient.invalidateQueries({ queryKey: ['reminder', variables.id] });
    },
  });
