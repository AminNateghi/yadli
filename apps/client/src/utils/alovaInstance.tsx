import { createAlova } from 'alova';
import adapterFetch from 'alova/fetch';
import ReactHook from 'alova/react';
import { getToken } from './authUtils';

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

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
  beforeRequest(method) {
    const token = getToken();
    if (token) method.config.headers.token = token;
  },

  // response interceptor
  responded: response => response.json(),
});

export default api;
