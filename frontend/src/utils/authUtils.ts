import ky from 'ky';
import { appRoute } from './appRouter';

export const AUTH_TOKEN_KEY = 'token';
export const AUTH_REFRESH_TOKEN_KEY = 'refresh-token';
export const USER_KEY = 'user';
export const NOTIFICATION_KEY = 'should-notify';
export const REMINDER_KEY = 'should-reminder';
export const FEEDBACK_KEY = 'should-feedback';

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const isAuthenticated = async (): Promise<boolean> => {
  const token = getToken();
  try {
    if (token) {
      return await ky
        .post<boolean>(`${BASE_URL}/auth/verify-token`, {
          json: { token },
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
        })
        .json();
    } else {
      return false;
    }
  } catch (error) {
    return false;
  }
};

export const setToken = (token: string, rememberMe: boolean): void => {
  if (rememberMe) localStorage.setItem(AUTH_TOKEN_KEY, token);
  else sessionStorage.setItem(AUTH_TOKEN_KEY, token);
};

export const setRefreshToken = (refreshToken: string, rememberMe: boolean): void => {
  if (rememberMe) localStorage.setItem(AUTH_REFRESH_TOKEN_KEY, refreshToken);
  else sessionStorage.setItem(AUTH_REFRESH_TOKEN_KEY, refreshToken);
};

export const getToken = (): string | null => {
  return localStorage.getItem(AUTH_TOKEN_KEY) || sessionStorage.getItem(AUTH_TOKEN_KEY);
};

export const getRefreshToken = (): string | null => {
  return localStorage.getItem(AUTH_REFRESH_TOKEN_KEY) || sessionStorage.getItem(AUTH_REFRESH_TOKEN_KEY);
};

export const removeTokens = (): void => {
  localStorage.removeItem(AUTH_TOKEN_KEY);
  sessionStorage.removeItem(AUTH_TOKEN_KEY);
  localStorage.removeItem(AUTH_REFRESH_TOKEN_KEY);
  sessionStorage.removeItem(AUTH_REFRESH_TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  sessionStorage.removeItem(USER_KEY);
  localStorage.removeItem(NOTIFICATION_KEY);
  localStorage.removeItem(REMINDER_KEY);
};

export const isValidToken = (token: string): boolean => {
  if (!token) return false;

  let isValid = false;
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const identityProp = 'Email'; // Exist as properties name in valid token
    isValid = Object.keys(payload).includes(identityProp);
  } catch (error) {
    return false;
  }
  return isValid;
};

type tokenFromStore = 'localStorage' | 'sessionStorage' | 'none';
export const getTokenFromStore = (): tokenFromStore => {
  const local = localStorage.getItem(AUTH_TOKEN_KEY);
  const session = sessionStorage.getItem(AUTH_TOKEN_KEY);
  if (local) return 'localStorage';
  else if (session) return 'sessionStorage';
  return 'none';
};

export const logout = () => {
  removeTokens();
  window.location.href = appRoute.login;
};

export const getNotificationBadge = (): boolean => {
  const result = localStorage.getItem(NOTIFICATION_KEY);
  return result == 'true' ? true : false;
};

export const setNotificationBadge = (status: boolean) => {
  localStorage.setItem(NOTIFICATION_KEY, String(status));
};

export const getReminderBadge = (): boolean => {
  const result = localStorage.getItem(REMINDER_KEY);
  return result == 'true' ? true : false;
};

export const setReminderBadge = (status: boolean) => {
  localStorage.setItem(REMINDER_KEY, String(status));
};

export const getFeedbackBadge = (): boolean => {
  const result = localStorage.getItem(FEEDBACK_KEY);
  return result == 'true' ? true : false;
};

export const setFeedbackBadge = (status: boolean) => {
  localStorage.setItem(FEEDBACK_KEY, String(status));
};
