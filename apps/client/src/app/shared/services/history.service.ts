import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { IRequestHistory, IResponseHistory } from '@yadli/domain';

@Injectable()
export class HistoryService {
  private api: string = process.env['API_URL'] + '/history';

  constructor(private http: HttpClient) {}

  list(payload: IRequestHistory) {
    let params = new HttpParams();
    params = params.append('vehicleId', payload.vehicleId);
    return this.http.get<IResponseHistory>(`${this.api}/list`, { params });
  }
}
