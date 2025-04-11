import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { ITokens, IResponseUser, IResponseUserVehicles, IRefreshToken } from '@yadli/domain';
import { environment } from 'apps/client/src/environments/environment';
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
    localStorage.removeItem(this.keyUser);
    this.accessTokensSubject.next(null);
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

    const api: string = environment.apiUrl;
    return this.http.post<IRefreshToken>(`${api}/auth/refreshToken`, {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    });
  }

  setTokens(token: ITokens) {
    localStorage.setItem(this.keyTokens, JSON.stringify(token));
    this.accessTokensSubject.next(token);
  }

  waitForTokenRefresh(): Observable<ITokens | null> {
    return this.accessTokensSubject.asObservable();
  }
}
