import axios, { AxiosError } from 'axios';
import { message } from 'antd';
import { getRefreshToken, getToken, logout, setRefreshToken, setToken } from './authUtils';
import { apiRefreshToken } from '@/services/auth/authClient';
import { ResponseLoginSuccess } from '@/services/auth/authInterface';
import { ApiResponse } from '@/services/_base/baseInterface';

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 30_000,
});

async function renewToken(refreshToken: string): Promise<boolean> {
  const newToken = await apiRefreshToken({ RefreshToken: refreshToken });
  let result = false;
  if (newToken.data?.status == 'success') {
    const data = newToken.data?.data as ResponseLoginSuccess;
    setToken(data.accessToken, true);
    setRefreshToken(data.refreshToken, true);
    result = true;
  } else {
    message.error(newToken.data.message?.text);
    result = false;
    logout();
  }

  return result;
}

// Request interceptor
api.interceptors.request.use(
  config => {
    const token = getToken();
    if (token) config.headers['Authorization'] = `Bearer ${token}`;

    return config;
  },
  error => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  response => {
    return response;
  },
  async error => {
    const originalRequest = error.config;
    const { response } = error as AxiosError;

    message.config({
      duration: 8,
    });



    if (response?.status === 401) {
      // bypass show error in login request
      const err = error as AxiosError<ApiResponse<any>>;
      if (String(err.response?.request.responseURL).includes('/auth/login')) {
        return Promise.reject(error);
      }

      // Handle unauthorized access
      // get new refresh token and retry the original request
      try {
        const prevRefreshToken = getRefreshToken();
        if (prevRefreshToken) {
          const result = await renewToken(prevRefreshToken);
          if (result) return api(originalRequest);
          else logout();
        } else {
          message.error('Session expired. Please log in again.');
          logout();
        }
      } catch (error) {
        return Promise.reject(error);
      }
    } else if (response?.status === 400) {
      const dt = response.data as ApiResponse<null>;
      if (dt?.errors?.length) {
        message.error(
          <>
            {dt.errors?.map((e: string, i: number) => (
              <p key={i}>{e}</p>
            ))}
          </>
        );
      } else {
        message.error(dt.message?.text);
      }
    } else if (response?.status === 403) {
      logout();
    } else if (response?.status === 500) {
      // Handle server errors
      message.error('An unexpected error occurred. Please try again later.');
    } else {
      console.error(error);
    }

    return Promise.reject(error); // Propagate the error to the calling code
  }
);

export default api;
