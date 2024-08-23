import { Injectable } from '@angular/core';
import { HttpClient, HttpResponseBase } from '@angular/common/http';
import {
  IChangePassword,
  IRequestUserDefault,
  IResponseBase,
  IResponseBaseWithData,
  IResponseUser,
  IUser,
} from '@yadli/domain';

@Injectable()
export class UserService {
  private api: string = process.env['API_URL'] + '/users';

  constructor(private http: HttpClient) {}

  view() {
    return this.http.get<IResponseUser>(`${this.api}/view`);
  }

  update(payload: IUser) {
    return this.http.patch<IResponseBase>(`${this.api}/update`, payload);
  }

  changePassword(payload: IChangePassword) {
    return this.http.post<IResponseBase>(`${this.api}/changePassword`, payload);
  }

  updateDefaults(payload: IRequestUserDefault) {
    return this.http.patch<HttpResponseBase>(`${this.api}/defaults`, payload);
  }
}
