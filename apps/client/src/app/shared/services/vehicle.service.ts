import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

import { VehicleAdd, VehicleBase } from "../models/vehicle.model";
import { ResponseBase, ResponseBaseWithData } from "../interfaces/response-base";

@Injectable()
export class VehicleService {

  private api: string = process.env.API_URL + '/vehicle';

  constructor(
    private http: HttpClient
  ) { }

  getAll(): Observable<ResponseBaseWithData<VehicleBase[]>> {
    return this.http.get<any>(`${this.api}`);
  }

  create(model: VehicleAdd): Observable<ResponseBase> {
    return this.http.post<any>(`${this.api}`, model);
  }

}
