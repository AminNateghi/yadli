import api from '../../utils/httpClient';
import { useMutation, useQuery } from '@tanstack/react-query';
import { BaseResponse, VehicleServiceDto, VehicleServiceUpdateDto } from '@shared/dist';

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
  });

export const useVehicleServiceUpdate = () =>
  useMutation({
    mutationFn: (payload: VehicleServiceUpdateDto) => api.patch<BaseResponse<null>>(endpoint, { json: payload }).json(),
  });
