import { UserVehiclesResponse } from './vehicle.interface.js';

export interface LoginDto {
  email: string;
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

export interface ILoginCheck extends LoginDto {
  email: string;
  emailConfirmed: boolean;
  mobileConfirmed: boolean;
  emailActivationToken: string | null;
  disabled: boolean;
  defaultLanguage: string | null;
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
  defaultVehicle: UserVehiclesResponse;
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

export interface UserPayloadDto {
  displayName: string;
  firstName: string;
  lastName: string;
  mobile: string;
}

export interface PanelLoginDto {
  userName: string;
  password: string;
}

export interface PanelVerifyCodeDto {
  userName: string;
  code: number;
}
