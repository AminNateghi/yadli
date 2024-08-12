import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IResponseBaseWithData, IResponseHistory } from '@yadli/domain';

@Injectable()
export class HistoryService {
  private api: string = process.env['API_URL'] + '/history';

  constructor(private http: HttpClient) {}

  list() {
    return this.http.get<IResponseBaseWithData<IResponseHistory>>(`${this.api}/list`);
  }
}
