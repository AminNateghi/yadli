import ky from 'ky';
import { getRefreshToken, getToken, removeTokens, setRefreshToken, setToken } from './authUtils';
import { getNavigateFunction, setNavigateFunction } from './navigation';
import appRoute from './app-router';
import authEndPoint from '@services/auth/authEndPoint';
import { IResponseBase, ITokens } from '../../../domain/src';

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

// const { onAuthRequired, onResponseRefreshToken } = createClientTokenAuthentication({
//   assignToken: method => {
//     const accessToken = getToken();
//     if (accessToken) {
//       method.config.headers.Authorization = `Bearer ${accessToken}`;
//     }
//   },

//   refreshToken: {
//     isExpired: () => {
//       const token = getToken();
//       if (!token) return true;
//       try {
//         const exp = JSON.parse(atob(token.split('.')[1])).exp;
//         const date = new Date();
//         return exp < date.getTime() / 1000;
//       } catch {
//         return true;
//       }
//     },

//     handler: async () => {
//       const responseRefreshToken = await fetch(`${BASE_URL}/${authEndPoint.refreshToken}`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({ refreshToken: getRefreshToken() }),
//       });

//       if (responseRefreshToken.ok) {
//         const resultRefreshToken = await responseRefreshToken.json();
//         console.log(resultRefreshToken);
//         setToken(resultRefreshToken.accessToken, true);
//         setRefreshToken(resultRefreshToken.refreshToken, true);

//         return resultRefreshToken;
//       } else {
//         removeTokens();
//         const navigate = getNavigateFunction();
//         if (navigate) navigate(appRoute.login);
//         throw new Error('Token refresh failed');
//       }
//     },
//   },

//   logout: () => {
//     removeTokens();
//     const navigate = getNavigateFunction();
//     if (navigate) navigate(appRoute.login);
//   },
// });

// const api = createAlova({
//   baseURL: BASE_URL,
//   timeout: 10_000,
//   statesHook: ReactHook,

//   requestAdapter: adapterFetch(),

//   // request interceptor
//   beforeRequest: onAuthRequired(),

//   // response interceptor
//   responded: onResponseRefreshToken({
//     // onSuccess: async (rawResponse: Response, method): Promise<IResponseBase<unknown>> => {
//     //   if (rawResponse.status == 401) {
//     //     removeTokens();
//     //     const navigate = getNavigateFunction();
//     //     if (navigate) navigate(appRoute.login);
//     //     throw new Error('Unauthorized');
//     //   }

//     //   const apiResponse: IResponseBase = await rawResponse.json();
//     //   return apiResponse;
//     // },
//     onError: err => {
//       console.error(err);
//     },
//   }),
// });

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
          const navigate = getNavigateFunction();
          if (navigate) navigate(appRoute.login);
          // throw new Error('Unauthorized');
        }
        return error;
      },
    ],
  },
});

export default api;
