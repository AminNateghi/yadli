export interface IResponseBase {
  success: boolean;
  message?: string;
}

export interface IResponseBaseWithData<T> extends IResponseBase {
  data?: T;
}
