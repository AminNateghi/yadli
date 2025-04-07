import { Injectable } from '@angular/core';
import { HttpClient, HttpResponseBase } from '@angular/common/http';
import { ILogin, ITokens, IVerifyCode, IVerifyToken } from '@yadli/domain';
import { environment } from '../../../environments/environment';

@Injectable()
export class AuthenticationService {
  private api: string = environment.apiUrl + '/auth';

  constructor(private http: HttpClient) {}

  login(model: ILogin) {
    return this.http.post<HttpResponseBase | ITokens>(`${this.api}/login`, model);
  }

  verifyCode(model: IVerifyCode) {
    return this.http.post<HttpResponseBase>(`${this.api}/verifyCode`, model);
  }

  verifyToken(model: IVerifyToken) {
    return this.http.post<HttpResponseBase>(`${this.api}/verifyToken`, model);
  }
}
