import ky from 'ky';
import { getToken, removeTokens } from './authUtils';
import { useNavigateFunction } from './navigation';
import { appRoute } from './appRouter';

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

const api = ky.create({
  prefixUrl: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },

  hooks: {
    beforeRequest: [
      request => {
        const token = getToken();
        if (token) {
          request.headers.set('Authorization', `Bearer ${token}`);
        }
      },
    ],

    beforeError: [
      async error => {
        if (error.response.status === 401) {
          error.name = 'UnauthorizedError';
          error.message = 'Session expired. Please log in again.';
          removeTokens();
          const navigate = useNavigateFunction();
          if (navigate) navigate(appRoute.login);
          throw new Error('Unauthorized');
        }
        return error;
      },
    ],
  },
});

export default api;
