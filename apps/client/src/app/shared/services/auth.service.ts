import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  ILogin,
  IResponseBase,
  IResponseBaseWithData,
  IResponseToken,
  ITokenVerify,
  IUserCreate,
} from '@yadli/domain';

@Injectable()
export class AuthService {
  private api: string = process.env['API_URL'] + '/auth';

  constructor(private http: HttpClient) {}

  login(model: ILogin) {
    return this.http.post<IResponseToken>(`${this.api}/login`, model);
  }

  register(model: IUserCreate) {
    return this.http.post<IResponseBaseWithData<any>>(`${this.api}/register`, model);
  }

  verify(model: ITokenVerify) {
    return this.http.post<IResponseBase>(`${this.api}/tokenVerify`, model);
  }
}
