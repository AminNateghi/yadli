import { Router } from '@angular/router';
import { Injectable } from '@angular/core';
import { AuthService } from '../../shared/services/auth.service';

@Injectable({ providedIn: 'root' })
export class AuthGuard {
  constructor(private router: Router, private sharedService: AuthService) {}

  async canActivate() {
    const token = this.sharedService.getTokens();
    if (token?.accessToken) {
      return true;
    }

    // not logged in so redirect to login page with the return url
    this.router.navigate(['/login']);
    return false;
  }
}
