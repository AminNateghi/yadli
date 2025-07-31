export const AUTH_TOKEN_KEY = 'token';
export const AUTH_REFRESH_TOKEN_KEY = 'refresh-token';
export const USER_KEY = 'user';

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
