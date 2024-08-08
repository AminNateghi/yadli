import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IRequestVehicleFuel, IResponseBase } from '@yadli/domain';

@Injectable()
export class FuelService {
  private api: string = process.env['API_URL'] + '/fuel';

  constructor(private http: HttpClient) {}

  // list() {
  //   return this.http.get<IResponseBaseWithData<IResponseUserVehicles[]>>(`${this.api}/list`);
  // }

  create(model: IRequestVehicleFuel) {
    return this.http.post<IResponseBase>(`${this.api}/create`, model);
  }

  // update(model: IVehicleUpdate) {
  //   return this.http.patch<IResponseBase>(`${this.api}/update`, model);
  // }

  // getById(payload: IVehicleView) {
  //   let params = new HttpParams();
  //   params = params.append('id', payload.id);
  //   return this.http.get<IResponseBaseWithData<IVehicle>>(`${this.api}/view`, { params });
  // }
}
