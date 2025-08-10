import api from '../../utils/httpClient';
import { useMutation } from '@tanstack/react-query';
import { BaseResponse, VehicleExpenseRequest } from '@shared/dist';

const serviceName = 'expense';

const endPoint = {
  create: serviceName + '/create',
};

export const useVehicleExpenseCreate = () =>
  useMutation({
    mutationFn: (payload: VehicleExpenseRequest) =>
      api.post<BaseResponse<null>>(endPoint.create, { json: payload }).json(),
  });
