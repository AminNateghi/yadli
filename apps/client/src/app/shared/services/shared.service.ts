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

  // user = signal<IResponseUser | null>({
  //   createdAt: new Date(),
  //   defaultLanguage: '',
  //   defaultTheme: '',
  //   defaultVehicle: {
  //     brandName: '',
  //     id: '',
  //     name: '',
  //   },
  //   displayName: '',
  //   email: '',
  //   firstName: '',
  //   lastName: '',
  //   mobile: '',
  // });

  getUser(): IResponseUser | null {
    const user = JSON.parse(localStorage.getItem(this.keyUser)!) as IResponseUser;
    return user?.email ? user : null;
  }

  setUser(user: IResponseUser) {
    localStorage.setItem(this.keyUser, JSON.stringify(user));
  }

  removeUser() {
    localStorage.removeItem(this.keyUser);
  }

  getToken(): IResponseToken | null {
    const token = JSON.parse(localStorage.getItem(this.keyToken)!) as IResponseToken;
    return token?.accessToken ? token : null;
  }

  setToken(token: IResponseToken) {
    localStorage.setItem(this.keyToken, JSON.stringify(token));
  }

  removeToken() {
    localStorage.removeItem(this.keyToken);
  }
}
