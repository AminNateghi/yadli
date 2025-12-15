import { useMutation, useQuery } from '@tanstack/react-query';
import { BaseResponse, ReminderCreateDto, ReminderListDto } from '@shared/dist';
import api from '../../utils/httpClient';
import { queryClient } from '@utils/queryClient';

const serviceName = 'reminder';
const endpoint = {
  list: serviceName + '/list',
  create: serviceName,
};

export const useReminders = (enabled: boolean) =>
  useQuery({
    queryKey: ['reminders'],
    queryFn: () => api.get<BaseResponse<ReminderListDto[]>>(endpoint.list).json(),
    enabled,
  });

export const useReminderCreate = () =>
  useMutation({
    mutationFn: (payload: ReminderCreateDto) => api.post<BaseResponse<null>>(endpoint.create, { json: payload }).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['reminders'] });
    },
  });
