export interface ILogin {
  email: string;
  password: string;
}

export interface IUser {
  name: string;
  email: string;
  mobile: string;
}

export interface IUserCreate {
  name: string;
  email: string;
  mobile: string;
  password: string;
}

export interface ITokenVerify {
  token: string;
}
