import api from '../../utils/httpClient';
import { useMutation, useQuery } from '@tanstack/react-query';
import { BaseResponse, ById, VehicleServiceDto, VehicleServiceUpdateDto } from '@shared/dist';
import { queryClient } from '@utils/queryClient';

const endpoint = 'service';

export const useVehicleServiceById = (enabled: boolean, id: string) =>
  useQuery({
    queryKey: ['Service', id],
    queryFn: () => api.get<BaseResponse<VehicleServiceUpdateDto>>(endpoint, { searchParams: { id } }).json(),
    enabled,
  });

export const useVehicleServiceCreate = () =>
  useMutation({
    mutationFn: (payload: VehicleServiceDto) => api.post<BaseResponse<null>>(endpoint, { json: payload }).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicle-history'] });
      queryClient.invalidateQueries({ queryKey: ['notification'] });
    },
  });

export const useVehicleServiceUpdate = () =>
  useMutation({
    mutationFn: (payload: VehicleServiceUpdateDto) => api.patch<BaseResponse<null>>(endpoint, { json: payload }).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicle-history'] });
      queryClient.invalidateQueries({ queryKey: ['notification'] });
    },
  });

export const useServiceDelete = () =>
  useMutation({
    mutationFn: (payload: ById) => api.delete(endpoint, { searchParams: { ...payload } }).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicle-history'] });
    },
  });
