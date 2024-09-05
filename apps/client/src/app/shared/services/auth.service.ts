import { Injectable } from '@angular/core';
import { HttpClient, HttpResponseBase } from '@angular/common/http';
import { ILogin, IResponseBase, IResponseToken, ITokenVerify, IUserCreate } from '@yadli/domain';
import { environment } from './../../../environment/environment';

@Injectable()
export class AuthService {
  private api: string = environment.apiUrl + '/auth';

  constructor(private http: HttpClient) {}

  login(model: ILogin) {
    return this.http.post<IResponseToken>(`${this.api}/login`, model);
  }

  register(model: IUserCreate) {
    return this.http.post<HttpResponseBase>(`${this.api}/register`, model);
  }

  verify(model: ITokenVerify) {
    return this.http.post<IResponseBase>(`${this.api}/tokenVerify`, model);
  }
}
