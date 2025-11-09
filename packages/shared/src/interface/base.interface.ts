export interface ById {
  id: string;
}

export interface ID {
  id?: string;
}

export interface BaseResponse<T> {
  data?: T;
  success: boolean;
}
