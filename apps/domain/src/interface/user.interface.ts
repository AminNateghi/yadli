import { IResponseUserVehicles } from './vehicle.interface';

export interface ILogin {
  email: string;
  password: string;
}

export interface ILoginCheck extends ILogin {
  emailConfirmed: boolean;
  mobileConfirmed: boolean;
  disabled: boolean;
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

export interface IChangePassword {
  currentPassword: string;
  newPassword: string;
}

export interface ITokenVerify {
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
