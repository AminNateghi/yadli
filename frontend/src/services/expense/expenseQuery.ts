import api from '@utils/httpClient';
import { useMutation, useQuery } from '@tanstack/react-query';
import {
  BaseResponse,
  ById,
  ShouldNotificationDto,
  VehicleExpenseCreate,
  VehicleExpenseResponse,
  VehicleExpenseUpdate,
} from '@shared/dist';
import { queryClient } from '@utils/queryClient';
import { setNotificationBadge } from '@utils/authUtils';

const endpoint = 'expense';

export const useVehicleExpenseById = (enabled: boolean, id: string) =>
  useQuery({
    queryKey: ['expense', id],
    queryFn: () => api.get<BaseResponse<VehicleExpenseResponse>>(endpoint, { searchParams: { id } }).json(),
    enabled,
  });

export const useVehicleExpenseCreate = () =>
  useMutation({
    mutationFn: (payload: VehicleExpenseCreate) =>
      api.post<BaseResponse<ShouldNotificationDto>>(endpoint, { json: payload }).json(),
    onSettled: res => {
      queryClient.invalidateQueries({ queryKey: ['vehicle-history'] });
      queryClient.invalidateQueries({ queryKey: ['notification'] });

      if (res?.data?.shouldNotification) setNotificationBadge(true);
    },
  });

export const useVehicleExpenseUpdate = () =>
  useMutation({
    mutationFn: (payload: VehicleExpenseUpdate) =>
      api.patch<BaseResponse<ShouldNotificationDto>>(endpoint, { json: payload }).json(),
    onSettled: res => {
      queryClient.invalidateQueries({ queryKey: ['vehicle-history'] });
      queryClient.invalidateQueries({ queryKey: ['notification'] });

      if (res?.data?.shouldNotification) setNotificationBadge(true);
    },
  });

export const useExpenseDelete = () =>
  useMutation({
    mutationFn: (payload: ById) => api.delete(endpoint, { searchParams: { ...payload } }).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicle-history'] });
    },
  });
