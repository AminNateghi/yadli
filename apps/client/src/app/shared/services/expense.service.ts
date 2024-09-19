import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpResponseBase } from '@angular/common/http';
import {
  IRequestById,
  IRequestFormVehicleExpense,
  IRequestUpdateVehicleExpense,
  IResponseFormVehicleExpense,
} from '@yadli/domain';
import { environment } from '../../../environments/environment';

@Injectable()
export class ExpenseService {
  private api: string = environment.apiUrl + '/expense';

  constructor(private http: HttpClient) {}

  create(payload: IRequestFormVehicleExpense) {
    return this.http.post<HttpResponseBase>(`${this.api}/create`, payload, { observe: 'response' });
  }

  update(payload: IRequestUpdateVehicleExpense) {
    return this.http.patch<HttpResponseBase>(`${this.api}/update`, payload, { observe: 'response' });
  }

  delete(payload: IRequestById) {
    let params = new HttpParams();
    params = params.append('id', payload.id);
    return this.http.delete<HttpResponseBase>(`${this.api}/delete`, { params });
  }

  view(payload: IRequestById) {
    let params = new HttpParams();
    params = params.append('id', payload.id);
    return this.http.get<IResponseFormVehicleExpense>(`${this.api}/view`, { params });
  }

  lastOdometer() {
    return this.http.get<number>(`${this.api}/lastOdometer`);
  }
}
