import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { IResponseBase, IResponseBaseWithData, IResponseUserVehicles, IVehicle, IVehicleUpdate, IVehicleView } from '@yadli/domain';

@Injectable()
export class VehicleService {
  private api: string = process.env['API_URL'] + '/vehicle';

  constructor(private http: HttpClient) {}

  list() {
    return this.http.get<IResponseBaseWithData<IResponseUserVehicles[] | null>>(`${this.api}/list`);
  }

  create(model: IVehicle) {
    return this.http.post<IResponseBase>(`${this.api}/create`, model);
  }

  update(model: IVehicleUpdate) {
    return this.http.patch<IResponseBase>(`${this.api}/update`, model);
  }

  getById(payload: IVehicleView) {
    let params = new HttpParams();
    params = params.append('id', payload.id);
    return this.http.get<IResponseBaseWithData<IVehicle>>(`${this.api}/view`, { params });
  }
}
