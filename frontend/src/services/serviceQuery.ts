import api from '@utils/httpClient';
import { useMutation, useQuery } from '@tanstack/react-query';
import { BaseResponse, ById, ShouldNotificationDto, VehicleServiceDto, VehicleServiceUpdateDto } from '@shared/dist';
import { queryClient } from '@utils/queryClient';
import { setNotificationBadge } from '@utils/authUtils';

const endpoint = 'service';

export const useVehicleServiceById = (enabled: boolean, id: string) =>
  useQuery({
    queryKey: ['Service', id],
    queryFn: () => api.get<BaseResponse<VehicleServiceUpdateDto>>(endpoint, { searchParams: { id } }).json(),
    enabled,
  });

export const useVehicleServiceCreate = () =>
  useMutation({
    mutationFn: (payload: VehicleServiceDto) =>
      api.post<BaseResponse<ShouldNotificationDto>>(endpoint, { json: payload }).json(),
    onSettled: res => {
      queryClient.invalidateQueries({ queryKey: ['vehicle-history'] });
      queryClient.invalidateQueries({ queryKey: ['notification'] });

      if (res?.data?.shouldNotification) setNotificationBadge(true);
    },
  });

export const useVehicleServiceUpdate = () =>
  useMutation({
    mutationFn: (payload: VehicleServiceUpdateDto) =>
      api.patch<BaseResponse<ShouldNotificationDto>>(endpoint, { json: payload }).json(),
    onSettled: res => {
      queryClient.invalidateQueries({ queryKey: ['vehicle-history'] });
      queryClient.invalidateQueries({ queryKey: ['notification'] });

      if (res?.data?.shouldNotification) setNotificationBadge(true);
    },
  });

export const useServiceDelete = () =>
  useMutation({
    mutationFn: (payload: ById) => api.delete(endpoint, { searchParams: { ...payload } }).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicle-history'] });
    },
  });
