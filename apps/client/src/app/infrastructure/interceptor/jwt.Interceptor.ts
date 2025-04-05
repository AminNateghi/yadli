import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, switchMap, throwError } from 'rxjs';
import { AuthService } from '../../shared/services/auth.service';
import { Router } from '@angular/router';

@Injectable()
export class JwtInterceptor implements HttpInterceptor {
  private isRefreshing = false;

  constructor(private authService: AuthService, private router: Router) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // const token = this.sharedService.getToken();

    // if (token?.accessToken) {
    //   request = request.clone({
    //     setHeaders: {
    //       Authorization: `Bearer ${token.accessToken}`,
    //     },
    //   });
    // }
    // return next.handle(request);

    const token = this.authService.getTokens();
    if (token?.accessToken) {
      request = this.addToken(request, token.accessToken);
    }

    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401) {
          // handle 401 Unauthorized error
          return this.handle401Error(request, next);
        }
        return throwError(() => error);
      })
    );
  }

  private addToken(request: HttpRequest<any>, token: string): HttpRequest<any> {
    return request.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  private handle401Error(request: HttpRequest<any>, next: HttpHandler) {
    if (!this.isRefreshing) {
      this.isRefreshing = true;

      // Attempt to refresh the token
      return this.authService.refreshToken().pipe(
        switchMap(newTokens => {
          this.isRefreshing = false;
          // Update tokens in the AuthService
          this.authService.setTokens({ accessToken: newTokens.accessToken, refreshToken: newTokens.refreshToken });

          // Retry the original request with the new access token
          return next.handle(this.addToken(request, newTokens.accessToken));
        }),
        catchError(refreshError => {
          this.isRefreshing = false;

          // If refresh token fails, log the user out
          if (refreshError.status === 401) {
            this.authService.logout();
            this.router.navigate(['/login']); // Redirect to login page
          }

          return throwError(() => refreshError);
        })
      );
    }

    // Wait for the token refresh to complete before retrying other requests
    return this.authService
      .waitForTokenRefresh()
      .pipe(switchMap(() => next.handle(this.addToken(request, this.authService.getTokens()?.accessToken!))));
  }
}
