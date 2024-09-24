import { ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { Injectable } from '@angular/core';
import { SharedService } from '../../shared/services/shared.service';

@Injectable({ providedIn: 'root' })
export class AuthGuard {
  constructor(private router: Router, private sharedService: SharedService) {}

  async canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    const token = this.sharedService.getToken();
    if (token?.accessToken) {
      return true;
    }

    // not logged in so redirect to login page with the return url
    this.router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
    return false;
  }
}
