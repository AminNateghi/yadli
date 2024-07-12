import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IResponseBase, IResponseBaseWithData, IUser } from '@yadli/domain';

@Injectable()
export class UserService {
  private api: string = process.env.API_URL + '/users';

  constructor(private http: HttpClient) {}

  info() {
    return this.http.get<IResponseBaseWithData<IUser>>(`${this.api}/info`);
  }

  update(model: IUser) {
    return this.http.put<IResponseBase>(`${this.api}`, model);
  }
}
