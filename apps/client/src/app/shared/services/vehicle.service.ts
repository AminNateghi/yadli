import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IResponseBase, IResponseBaseWithData, IVehicle } from '@yadli/domain';

@Injectable()
export class VehicleService {
  private api: string = process.env['API_URL'] + '/vehicle';

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<IResponseBaseWithData<IVehicle[]>>(`${this.api}`);
  }

  create(model: IVehicle) {
    return this.http.post<IResponseBase>(`${this.api}`, model);
  }
}
