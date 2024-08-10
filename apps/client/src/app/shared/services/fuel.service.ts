import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IRequestVehicleFuel, IResponseBase } from '@yadli/domain';

@Injectable()
export class FuelService {
  private api: string = process.env['API_URL'] + '/fuel';

  constructor(private http: HttpClient) {}

  create(model: IRequestVehicleFuel) {
    return this.http.post<IResponseBase>(`${this.api}/create`, model);
  }
}
