import { HttpEventType, HttpHandlerFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, switchMap, tap, throwError } from 'rxjs';
import { AuthService } from '../../shared/services/auth.service';
import { Router } from '@angular/router';

let isRefreshing = false;

export function errorInterceptor(request: HttpRequest<unknown>, next: HttpHandlerFn) {
  return next(request).pipe(
    tap(event => {
      if (event.type === HttpEventType.Response) {
        if (event.status === 401) {
          return error401(request, next);
        }
      }
      return request;
    })
  );
}

function addToken(request: HttpRequest<any>, token: string): HttpRequest<any> {
  return request.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`,
    },
  });
}

function error401(request: HttpRequest<any>, next: HttpHandlerFn) {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!isRefreshing) {
    isRefreshing = true;

    // Attempt to refresh the token
    return authService.refreshToken().pipe(
      switchMap(newTokens => {
        isRefreshing = false;
        // Update tokens in the AuthService
        authService.setTokens({ accessToken: newTokens.accessToken, refreshToken: newTokens.refreshToken });

        // Retry the original request with the new access token
        const newRequest = addToken(request, newTokens.accessToken);
        return next(newRequest);
      }),
      catchError(refreshError => {
        isRefreshing = false;

        // If refresh token fails, log the user out
        if (refreshError.status === 401) {
          authService.logout();
          router.navigate(['/login']); // Redirect to login page
        }

        return throwError(() => refreshError);
      })
    );
  }

  return request;
}
