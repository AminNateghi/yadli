import api from '@utils/httpClient';
import { useMutation, useQuery } from '@tanstack/react-query';
import {
  BaseResponse,
  ById,
  ShouldNotificationDto,
  VehicleFuelCreate,
  VehicleFuelResponse,
  VehicleFuelUpdate,
} from '@shared/dist';
import { queryClient } from '@utils/queryClient';
import { setNotificationBadge } from '@utils/authUtils';

const endPoint = 'fuel';

export const useVehicleFuelById = (enabled: boolean, id: string) =>
  useQuery({
    queryKey: ['fuel', id],
    queryFn: () => api.get<BaseResponse<VehicleFuelResponse>>(endPoint, { searchParams: { id } }).json(),
    enabled,
  });

export const useVehicleFuelCreate = () =>
  useMutation({
    mutationFn: (payload: VehicleFuelCreate) =>
      api.post<BaseResponse<ShouldNotificationDto>>(endPoint, { json: payload }).json(),
    onSettled: res => {
      queryClient.invalidateQueries({ queryKey: ['vehicle-history'] });
      queryClient.invalidateQueries({ queryKey: ['notification'] });

      if (res?.data?.shouldNotification) setNotificationBadge(true);
    },
  });

export const useVehicleFuelUpdate = () =>
  useMutation({
    mutationFn: (payload: VehicleFuelUpdate) =>
      api.patch<BaseResponse<ShouldNotificationDto>>(endPoint, { json: payload }).json(),
    onSettled: res => {
      queryClient.invalidateQueries({ queryKey: ['vehicle-history'] });
      queryClient.invalidateQueries({ queryKey: ['notification'] });

      if (res?.data?.shouldNotification) setNotificationBadge(true);
    },
  });

export const useVehicleFuelDelete = () =>
  useMutation({
    mutationFn: (payload: ById) => api.delete(endPoint, { searchParams: { ...payload } }).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicle-history'] });
    },
  });
