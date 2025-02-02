import { map } from 'rxjs';
import { Injectable } from '@angular/core';
import { HttpClient, HttpResponseBase } from '@angular/common/http';
import {
  IActivateEmail,
  ILogin,
  IResendActivationEmail,
  IResponseBase,
  IResponseToken,
  ITokenVerify,
  IUserCreate,
} from '@yadli/domain';
import { environment } from '../../../environments/environment';
import { SharedService } from './shared.service';

@Injectable()
export class AuthenticationService {
  private api: string = environment.apiUrl + '/auth';

  constructor(private http: HttpClient, private sharedService: SharedService) {}

  login(model: ILogin) {
    return this.http.post<IResponseToken>(`${this.api}/login`, model).pipe(
      map(result => {
        this.sharedService.setToken(result);
        return result;
      })
    );
  }

  register(model: IUserCreate) {
    return this.http.post<HttpResponseBase>(`${this.api}/register`, model);
  }

  verify(model: ITokenVerify) {
    return this.http.post<IResponseBase>(`${this.api}/tokenVerify`, model);
  }

  resendActivationEmail(payload: IResendActivationEmail) {
    return this.http.post<HttpResponseBase>(`${this.api}/resendActivationEmail`, payload);
  }

  activateEmail(model: IActivateEmail) {
    return this.http.post<HttpResponseBase>(`${this.api}/activateAccount`, model);
  }
}
