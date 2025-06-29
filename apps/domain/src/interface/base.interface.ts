export interface IRequestById {
  id: string;
}

export interface ID {
  id?: string;
}

export interface IResponseBase<T = unknown> {
  success: boolean;
  message?: string;
  data: T;
}
