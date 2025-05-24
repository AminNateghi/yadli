import { useRequest } from 'alova/client';
import api from '../../utils/alovaInstance';
import authEndPoint from './authEndPoint';
import { ILogin } from '../../../../domain/src';

export const useLogin = () =>
  useRequest((payload: ILogin) => api.Post(authEndPoint.login, payload), { immediate: false });
