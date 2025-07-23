import ky from 'ky';
import { getRefreshToken, getToken, removeTokens, setRefreshToken, setToken } from './authUtils';
import { useNavigateFunction } from './navigation';
import { appRoute } from './appRouter';
import { ITokens } from '../../../domain/src';

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

let isRefreshing = false;
let refreshPromise: Promise<ITokens | null> | null = null;

const api = ky.create({
  prefixUrl: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  hooks: {
    beforeRequest: [
      async request => {
        const token = getToken();
        if (token && !request.headers.has('Authorization')) {
          request.headers.set('Authorization', `Bearer ${token}`);
        }
      },
    ],
    afterResponse: [
      async (request, options, response) => {
        if (response.status === 401) {
          // If a refresh token request itself fails with 401, don't try to refresh again
          if (request.url.includes('auth/refreshToken')) {
            console.error('Refresh token request failed with 401. Logging out.');
            removeTokensAndRedirect();
            throw new Error('Refresh token invalid or expired.');
          }

          if (!isRefreshing) {
            isRefreshing = true;
            refreshPromise = renewToken();
          }

          try {
            const newTokens = await refreshPromise;
            isRefreshing = false;
            refreshPromise = null;

            if (newTokens) {
              // Retry the original request with the new token
              const newRequest = request.clone();
              newRequest.headers.set('Authorization', `Bearer ${newTokens.accessToken}`);
              return ky(newRequest); // Retry the original request
            } else {
              // Refresh token failed, clear tokens and redirect
              removeTokensAndRedirect();
              throw new Error('Could not refresh token. Redirecting to login.');
            }
          } catch (refreshError) {
            isRefreshing = false;
            refreshPromise = null;
            console.error('Error refreshing token:', refreshError);
            removeTokensAndRedirect();
            throw refreshError;
          }
        }
        return response;
      },
    ],
    beforeError: [
      error => {
        // global error
        return error;
      },
    ],
  },
});

async function renewToken(): Promise<ITokens | null> {
  const currentRefreshToken = getRefreshToken();

  if (!currentRefreshToken) {
    console.warn('No refresh token found. Redirecting to login.');
    removeTokensAndRedirect();
    return null;
  }

  try {
    const newToken = await ky
      .post<ITokens>(`${BASE_URL}/auth/refreshToken`, {
        json: { refreshToken: currentRefreshToken },
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
      })
      .json();

    if (newToken?.accessToken && newToken?.refreshToken) {
      setToken(newToken.accessToken, true);
      setRefreshToken(newToken.refreshToken, true);
      console.log('Token successfully refreshed.');
      return newToken;
    } else {
      console.error('Invalid token structure received after refresh.');
      removeTokensAndRedirect();
      return null;
    }
  } catch (error) {
    console.error('Failed to renew token:', error);
    removeTokensAndRedirect();
    return null;
  }
}

function removeTokensAndRedirect(): void {
  removeTokens();
  const navigate = useNavigateFunction();
  if (navigate) {
    navigate(appRoute.login);
  }
}

export default api;
