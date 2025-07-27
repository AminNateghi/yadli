import api from '../../utils/httpClient';
import { BaseResponse, IRequestFormVehicleExpense } from '../../../../domain/src';
import { useMutation } from '@tanstack/react-query';

const serviceName = 'expense';

const endPoint = {
  create: serviceName + '/create',
};

export const useVehicleExpenseCreate = () =>
  useMutation({
    mutationFn: (payload: IRequestFormVehicleExpense) =>
      api.post<BaseResponse<null>>(endPoint.create, { json: payload }).json(),
  });
