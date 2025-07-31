export interface IRequestById {
  id: string;
}

export interface ID {
  id?: string;
}

export interface BaseResponse<T> {
  data?: T;
  status: number;
}
