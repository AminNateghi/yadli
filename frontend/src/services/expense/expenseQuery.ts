import api from '../../utils/httpClient';
import { useMutation, useQuery } from '@tanstack/react-query';
import { BaseResponse, VehicleExpenseRequest } from '@shared/dist';

const endPoint = 'expense';

// const endPoint = {
//   create: serviceName + '/create',
// };

export const useVehicleExpenseById = (enabled: boolean, id: string) =>
  useQuery({
    queryKey: ['expense', id],
    queryFn: () => api.get<BaseResponse<VehicleExpenseRequest>>(endPoint, { searchParams: { id } }).json(),
    enabled,
  });

export const useVehicleExpenseCreate = () =>
  useMutation({
    mutationFn: (payload: VehicleExpenseRequest) => api.post<BaseResponse<null>>(endPoint, { json: payload }).json(),
  });
