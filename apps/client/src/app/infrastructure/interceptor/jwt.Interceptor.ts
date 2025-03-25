import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { SharedService } from '../../shared/services/shared.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

@Injectable()
export class JwtInterceptor implements HttpInterceptor {
  constructor(private notify: ToastrService, private router: Router, private sharedService: SharedService) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = this.sharedService.getToken();

    if (token?.accessToken) {
      request = request.clone({
        setHeaders: {
          Authorization: `Bearer ${token.accessToken}`,
        },
      });
    }

    return next.handle(request).pipe(
      catchError(err => {
        let error: any;

        console.log(err);

        if (err.status === 400) {
          error = err.error.message ?? 'Wrong data header request';
        } else if (err.status === 401) {
          error = 'You do not have access to this section';
          this.router.navigate(['/login']);
        } else if (err.status === 0) {
          error = 'Error connecting to server!';
        }
        this.notify.error(error);
        return throwError(() => error);
      })
    );
  }
}
