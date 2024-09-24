import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { IRequestHistory, IResponseHistory } from '@yadli/domain';
import { environment } from '../../../environments/environment';

@Injectable()
export class HistoryService {
  private api: string = environment.apiUrl + '/history';

  constructor(private http: HttpClient) {}

  list(payload: IRequestHistory) {
    let params = new HttpParams();
    params = params.append('vehicleId', payload.vehicleId);
    return this.http.get<IResponseHistory>(`${this.api}/list`, { params });
  }

  lastOdometer() {
    return this.http.get<number>(`${this.api}/lastOdometer`);
  }
}
