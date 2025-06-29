import api from '../../utils/alovaInstance';
import { ILogin, IRefreshToken, ITokens, IVerifyCode } from '../../../../domain/src';
import { useMutation } from '@tanstack/react-query';

const serviceName = 'auth';

const endPoint = {
  login: serviceName + '/login',
  code: serviceName + '/verifyCode',
  refreshToken: serviceName + '/refreshToken',
};

export const useLogin = () =>
  useMutation({
    mutationFn: (payload: ILogin) => api.post(endPoint.login, { json: payload }).json(),
  });

export const useVerifyCode = () =>
  useMutation({
    mutationFn: (payload: IVerifyCode) => api.post<ITokens | null>(endPoint.code, { json: payload }).json(),
  });

export const useRefreshToken = () =>
  useMutation({
    mutationFn: (payload: IRefreshToken) => api.post<ITokens | null>(endPoint.refreshToken, { json: payload }).json(),
  });
