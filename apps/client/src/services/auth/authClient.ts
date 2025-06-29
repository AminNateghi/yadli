import { useRequest } from 'alova/client';
import api from '../../utils/alovaInstance';
import authEndPoint from './authEndPoint';
import { ILogin, IRefreshToken, ITokens, IVerifyCode } from '../../../../domain/src';

export const useLogin = () =>
  useRequest((payload: ILogin) => api.Post(authEndPoint.login, payload), { immediate: false });

export const useVerifyCode = () =>
  useRequest((payload: IVerifyCode) => api.Post<ITokens | null>(authEndPoint.code, payload), { immediate: false });

export const useRefreshToken = () =>
  useRequest((payload: IRefreshToken) => api.Post<ITokens | null>(authEndPoint.refreshToken, payload), {
    immediate: false,
  });
