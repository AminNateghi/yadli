import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { IResponseBase, IResponseUserVehicles, IVehicle, IVehicleUpdate, IRequestVehicle } from '@yadli/domain';
import { environment } from '../../../environments/environment';

@Injectable()
export class VehicleService {
  private api: string = environment.apiUrl + '/vehicle';

  constructor(private http: HttpClient) {}

  list() {
    return this.http.get<IResponseUserVehicles[]>(`${this.api}/list`);
  }

  create(model: IVehicle) {
    return this.http.post<IResponseBase>(`${this.api}/create`, model);
  }

  update(model: IVehicleUpdate) {
    return this.http.patch<IResponseBase>(`${this.api}/update`, model);
  }

  delete(payload: IRequestVehicle) {
    let params = new HttpParams();
    params = params.append('id', payload.id);
    return this.http.delete<IResponseBase>(`${this.api}/delete`, { params });
  }

  view(payload: IRequestVehicle) {
    let params = new HttpParams();
    params = params.append('id', payload.id);
    return this.http.get<IVehicle>(`${this.api}/view`, { params });
  }
}
