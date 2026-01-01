import api from '../../utils/httpClient';
import { useMutation, useQuery } from '@tanstack/react-query';
import { BaseResponse, ById, VehicleExpenseCreate, VehicleExpenseResponse, VehicleExpenseUpdate } from '@shared/dist';
import { queryClient } from '@utils/queryClient';

const endpoint = 'expense';

export const useVehicleExpenseById = (enabled: boolean, id: string) =>
  useQuery({
    queryKey: ['expense', id],
    queryFn: () => api.get<BaseResponse<VehicleExpenseResponse>>(endpoint, { searchParams: { id } }).json(),
    enabled,
  });

export const useVehicleExpenseCreate = () =>
  useMutation({
    mutationFn: (payload: VehicleExpenseCreate) => api.post<BaseResponse<null>>(endpoint, { json: payload }).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicle-history'] });
      queryClient.invalidateQueries({ queryKey: ['notification'] });
    },
  });

export const useVehicleExpenseUpdate = () =>
  useMutation({
    mutationFn: (payload: VehicleExpenseUpdate) => api.patch<BaseResponse<null>>(endpoint, { json: payload }).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicle-history'] });
      queryClient.invalidateQueries({ queryKey: ['notification'] });
    },
  });

export const useExpenseDelete = () =>
  useMutation({
    mutationFn: (payload: ById) => api.delete(endpoint, { searchParams: { ...payload } }).json(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicle-history'] });
    },
  });
