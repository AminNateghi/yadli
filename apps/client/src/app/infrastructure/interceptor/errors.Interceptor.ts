import { Router } from '@angular/router';
import { inject } from '@angular/core';
import { HttpHandlerFn, HttpRequest } from '@angular/common/http';
import { catchError, switchMap, throwError, of, shareReplay, Observable } from 'rxjs';
import { AuthService } from '../../shared/services/auth.service';

let isRefreshing = false;
let refreshToken$: Observable<any> | null = null;

export function errorInterceptor(request: HttpRequest<unknown>, next: HttpHandlerFn) {
  const authService = inject(AuthService);
  const router = inject(Router);

  return next(request).pipe(
    catchError(error => {
      if (error.status === 401 && !request.url.includes('/refreshToken')) {
        return handle401Error(request, next);
      }
      return throwError(() => error);
    })
  );

  function addToken(request: HttpRequest<any>, token: string): HttpRequest<any> {
    return request.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  function handle401Error(request: HttpRequest<any>, next: HttpHandlerFn) {
    if (!isRefreshing) {
      isRefreshing = true;
      refreshToken$ = authService.refreshToken().pipe(
        switchMap(newTokens => {
          isRefreshing = false;
          authService.setTokens({ accessToken: newTokens.accessToken, refreshToken: newTokens.refreshToken });
          return of(newTokens);
        }),
        catchError(refreshError => {
          isRefreshing = false;
          if (refreshError.status === 401) {
            authService.logout();
            router.navigate(['/login']);
          }
          return throwError(() => refreshError);
        }),
        shareReplay()
      );
    }

    return refreshToken$!.pipe(
      switchMap(newTokens => {
        const newRequest = addToken(request, newTokens.accessToken);
        return next(newRequest);
      })
    );
  }
}
