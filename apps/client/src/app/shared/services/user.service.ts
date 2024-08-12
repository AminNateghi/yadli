import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IChangePassword, IResponseBase, IResponseBaseWithData, IResponseUser, IUser } from '@yadli/domain';

@Injectable()
export class UserService {
  private api: string = process.env['API_URL'] + '/users';

  constructor(private http: HttpClient) {}

  info() {
    return this.http.get<IResponseBaseWithData<IResponseUser>>(`${this.api}/info`);
  }

  update(payload: IUser) {
    return this.http.patch<IResponseBase>(`${this.api}/update`, payload);
  }

  changePassword(payload: IChangePassword) {
    return this.http.post<IResponseBase>(`${this.api}/changePassword`, payload);
  }
}
