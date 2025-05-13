import { AxiosResponse } from "axios";
import authEndPoint from "./authEndPoint";

export const apiLogin = (payload: ILogin): Promise<AxiosResponse<any>> => {
  return api.post(authEndPoint.login, payload).then(response => response);
};
