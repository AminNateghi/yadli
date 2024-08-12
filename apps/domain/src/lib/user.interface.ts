export interface ILogin {
  email: string;
  password: string;
}

export interface IUser {
  displayName: string;
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
}

export interface IResponseUser extends IUser {
  createdAt: Date;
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
  refreshToken: string;
}

export interface IResponseToken {
  accessToken: string;
  refreshToken: string;
  user: {
    email: string;
  };
}
