import { Router } from '@angular/router';
import { Injectable } from '@angular/core';
import { AuthService } from '../../shared/services/auth.service';

@Injectable({ providedIn: 'root' })
export class AuthGuard {
  constructor(private router: Router, private authService: AuthService) {}

  async canActivate() {
    // const localToken = localStorage.getItem('token');
    // if (localToken) {
    //   const tokenValid = await firstValueFrom(this.authService.verify({ token: localToken }));
    //   if (tokenValid.success) {
    //     return true;
    //   } else {
    //     this.router.navigate(['login']);
    //     return false;
    //   }
    // } else {
    //   this.router.navigate(['login']);
    //   return false;
    // }

    const localToken = localStorage.getItem('token');
    if (localToken) {
      return true;
    } else {
      this.router.navigate(['login']);
      return false;
    }
  }
}
