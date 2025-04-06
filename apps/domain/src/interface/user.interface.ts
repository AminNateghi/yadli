import { IResponseUserVehicles } from './vehicle.interface';

export interface ILogin {
  email: string;
  // defaultLanguage: string;
}

export interface IVerifyCode {
  email: string;
  code: number;
}

export interface ILoginResponse {
  email: string;
}

export interface ILoginCodeResponse {
  email: string;
  code: number;
}

export interface ISentEmail {
  emailSent: boolean;
}

export interface ILoginCheck extends ILogin {
  email: string;
  emailConfirmed: boolean;
  mobileConfirmed: boolean;
  emailActivationToken: string | null;
  disabled: boolean;
}

export interface ILoginVerify {
  email: string;
  emailActivationToken: string;
}

export interface IResendActivationEmail {
  email: string;
}

export interface IActivateEmail {
  token: string;
}

export interface IUser {
  displayName: string;
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
}

export interface IUserEmailActivation {
  displayName: string;
  firstName: string;
  lastName: string;
  email: string;
  emailConfirmed: boolean;
  emailActivationToken: string;
  mobile: string;
}

export interface IResponseUser extends IUser {
  createdAt: Date;
  defaultLanguage: string;
  defaultTheme: string;
  defaultVehicle: IResponseUserVehicles;
}

export interface IUserCreate extends IUser {
  password: string;
}

export interface IUserWithCode {
  email: string;
  code: number;
  codeHashed: string;
}

export interface IVerifyToken {
  token: string;
}

export interface IJwtPayload {
  email: string;
}

export interface IRefreshToken {
  accessToken: string;
  refreshToken: string;
}

export interface ITokens {
  accessToken: string;
  refreshToken: string;
}

export interface IRequestUserDefault {
  language?: string;
  theme?: string;
  vehicle?: string;
}
