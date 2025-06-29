import { createAlova } from 'alova';
import adapterFetch from 'alova/fetch';
import ReactHook from 'alova/react';
import { getToken, removeTokens, setToken } from './authUtils';
import { createClientTokenAuthentication } from 'alova/client';
import { getNavigateFunction, setNavigateFunction } from './navigation';
import appRoute from './app-router';
import authEndPoint from '@services/auth/authEndPoint';

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

const { onAuthRequired, onResponseRefreshToken } = createClientTokenAuthentication({
  assignToken: method => {
    const accessToken = getToken();
    if (accessToken) {
      method.config.headers.Authorization = `Bearer ${accessToken}`;
    }
  },

  refreshToken: {
    isExpired: () => {
      return false;
    },
    handler: async () => {
      const resRefreshToken = await fetch(authEndPoint.refreshToken);
      if (resRefreshToken.ok) {
        const resultRefreshToken = resRefreshToken.json();
        console.log('refresh token', resultRefreshToken);
      } else {
        removeTokens();
        const navigate = getNavigateFunction();
        if (navigate) navigate(appRoute.login);
      }
    },
  },

  logout: () => {
    removeTokens();
    const navigate = getNavigateFunction();
    if (navigate) navigate(appRoute.login);
  },
});

const api = createAlova({
  baseURL: BASE_URL,
  timeout: 10_000,
  // cacheFor: {
  //   GET: 0, // Close all GET caches
  //   POST: 60 * 60 * 1000, // Set all POST caches for 1 hour
  // },
  requestAdapter: adapterFetch(),
  statesHook: ReactHook,

  // request interceptor
  beforeRequest: onAuthRequired(),

  // response interceptor
  responded: onResponseRefreshToken({
    onSuccess: (response, method) => {
      if (response.status == 401) {
        const navigate = getNavigateFunction();
        if (navigate) navigate(appRoute.login);
      }
      return response.json();
    },
    onError: err => {
      console.log(err);
    },
  }),
});

export default api;
