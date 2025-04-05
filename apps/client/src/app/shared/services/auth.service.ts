import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { ITokens, IResponseUser, IResponseUserVehicles, IRefreshToken } from '@yadli/domain';
import { BehaviorSubject, Observable, throwError } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private accessTokensSubject: BehaviorSubject<ITokens | null> = new BehaviorSubject<ITokens | null>(null);

  constructor(private http: HttpClient) {}

  keyUser = 'user';
  keyTokens = 'tokens';

  toolbarTitle = signal<string>('-');

  selectedVehicle = signal<IResponseUserVehicles>({
    id: '',
    brandName: '',
    name: '',
  });

  userVehicles = signal<IResponseUserVehicles[]>([]);

  getUser(): IResponseUser | null {
    try {
      const userStr = localStorage.getItem(this.keyUser);
      if (!userStr) return null;

      const token = JSON.parse(userStr) as IResponseUser;
      return token?.email ? token : null;
    } catch (error) {
      return null;
    }
  }

  setUser(user: IResponseUser) {
    localStorage.setItem(this.keyUser, JSON.stringify(user));
  }

  logout(): void {
    localStorage.removeItem(this.keyTokens);
    this.accessTokensSubject.next(null);
  }

  removeUser() {
    localStorage.removeItem(this.keyUser);
  }

  getTokens(): ITokens | null {
    try {
      const tokenStr = localStorage.getItem(this.keyTokens);
      if (!tokenStr) return null;

      const token = JSON.parse(tokenStr) as ITokens;
      return token?.accessToken ? token : null;
    } catch (error) {
      return null;
    }
  }

  refreshToken(): Observable<{ accessToken: string; refreshToken: string }> {
    const tokens = this.getTokens();

    if (!tokens?.refreshToken) {
      return throwError(() => 'No refresh token available');
    }

    return this.http.post<IRefreshToken>(`auth/refreshToken`, {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    });
  }

  setTokens(token: ITokens) {
    localStorage.setItem(this.keyTokens, JSON.stringify(token));
    this.accessTokensSubject.next(token);
  }

  removeToken() {
    localStorage.removeItem(this.keyTokens);
  }

  waitForTokenRefresh(): Observable<ITokens | null> {
    return this.accessTokensSubject.asObservable();
  }
}
