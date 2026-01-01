import api from '../../utils/httpClient';
import { useMutation, useQuery } from '@tanstack/react-query';
import { BaseResponse, ById, VehicleFuelCreate, VehicleFuelResponse, VehicleFuelUpdate } from '@shared/dist';
import { queryClient } from '@utils/queryClient';

const endPoint = 'fuel';

// const endPoint = {
//   create: serviceName ,
// };

export const useVehicleFuelById = (enabled: boolean, id: string) =>
  useQuery({
    queryKey: ['fuel', id],
    queryFn: () => api.get<BaseResponse<VehicleFuelResponse>>(endPoint, { searchParams: { id } }).json(),
    enabled,
  });

export const useVehicleFuelCreate = () =>
  useMutation({
    mutationFn: (payload: VehicleFuelCreate) => api.post<BaseResponse<ById>>(endPoint, { json: payload }).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicle-history'] });
      queryClient.invalidateQueries({ queryKey: ['notification'] });
    },
  });

export const useVehicleFuelUpdate = () =>
  useMutation({
    mutationFn: (payload: VehicleFuelUpdate) => api.patch<BaseResponse<ById>>(endPoint, { json: payload }).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicle-history'] });
      queryClient.invalidateQueries({ queryKey: ['notification'] });
    },
  });

export const useVehicleFuelDelete = () =>
  useMutation({
    mutationFn: (payload: ById) => api.delete(endPoint, { searchParams: { ...payload } }).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicle-history'] });
    },
  });
