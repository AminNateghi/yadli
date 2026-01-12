import { useMutation } from '@tanstack/react-query';
import api from '@utils/httpClient';
import type { RefreshTokenDto, TokensDto, PanelLoginDto, PanelVerifyCodeDto } from '@shared/dist';

const serviceName = 'auth';

const endPoint = {
  login: serviceName + '/login',
  code: serviceName + '/verify-code',
  refreshToken: serviceName + '/refresh-token',
  verifyToken: serviceName + '/verify-token',
};

export const useLogin = () =>
  useMutation({
    mutationFn: (payload: PanelLoginDto) => api.post(endPoint.login, { json: payload }).json(),
  });

export const useVerifyCode = () =>
  useMutation({
    mutationFn: (payload: PanelVerifyCodeDto) => api.post<TokensDto | null>(endPoint.code, { json: payload }).json(),
  });

export const useRefreshToken = () =>
  useMutation({
    mutationFn: (payload: RefreshTokenDto) =>
      api.post<TokensDto | null>(endPoint.refreshToken, { json: payload }).json(),
  });
