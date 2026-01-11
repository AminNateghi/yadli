import api from '../../utils/httpClient';
import type { LoginDto, IRefreshToken, ITokens, IVerifyCode } from '@shared/dist';
import { useMutation } from '@tanstack/react-query';

const serviceName = 'auth';

const endPoint = {
  login: serviceName + '/login',
  code: serviceName + '/verify-code',
  refreshToken: serviceName + '/refresh-token',
  verifyToken: serviceName + '/verify-token',
};

export const useLogin = () =>
  useMutation({
    mutationFn: (payload: LoginDto) => api.post(endPoint.login, { json: payload }).json(),
  });

export const useVerifyCode = () =>
  useMutation({
    mutationFn: (payload: IVerifyCode) => api.post<ITokens | null>(endPoint.code, { json: payload }).json(),
  });

export const useRefreshToken = () =>
  useMutation({
    mutationFn: (payload: IRefreshToken) => api.post<ITokens | null>(endPoint.refreshToken, { json: payload }).json(),
  });
