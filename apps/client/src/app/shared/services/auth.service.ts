import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Login } from '../models/login.model';
import { Register } from '../models/register.model';
import { Verify } from '../models/verify.model';
import { IResponseBase, IResponseBaseWithData } from '@yadli/domain';

@Injectable()
export class AuthService {
  private api: string = process.env.API_URL + '/auth';

  constructor(private http: HttpClient) {}

  login(model: Login) {
    return this.http.post<IResponseBaseWithData<any>>(
      `${this.api}/login`,
      model
    );
  }

  register(model: Register) {
    return this.http.post<IResponseBaseWithData<any>>(
      `${this.api}/register`,
      model
    );
  }

  verify(token: Verify) {
    return this.http.post<IResponseBase>(`${this.api}/verify`, token);
  }
}
