import { Injectable, signal } from '@angular/core';
import { IResponseToken, IResponseUser, IResponseUserVehicles } from '@yadli/domain';

@Injectable({ providedIn: 'root' })
export class SharedService {
  keyUser = 'user';
  keyToken = 'token';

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

  removeUser() {
    localStorage.removeItem(this.keyUser);
  }

  getToken(): IResponseToken | null {
    try {
      const tokenStr = localStorage.getItem(this.keyToken);
      if (!tokenStr) return null;

      const token = JSON.parse(tokenStr) as IResponseToken;
      return token?.accessToken ? token : null;
    } catch (error) {
      return null;
    }
  }

  setToken(token: IResponseToken) {
    localStorage.setItem(this.keyToken, JSON.stringify(token));
  }

  removeToken() {
    localStorage.removeItem(this.keyToken);
  }
}
