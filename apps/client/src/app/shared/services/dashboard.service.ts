import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { IStats, IRequestStats } from '@yadli/domain';
import { environment } from './../../../environment/environment';

@Injectable()
export class DashboardService {
  private api: string = environment.apiUrl + '/dashboard';

  constructor(private http: HttpClient) {}

  stats(payload: IRequestStats) {
    let params = new HttpParams();
    params = params.append('vehicleId', payload.vehicleId);
    return this.http.get<IStats>(`${this.api}/stats`, { params });
  }
}
