import { SetMetadata } from '@nestjs/common';

export enum AuthType {
  Bearer,
  None,
}

export const AUTH_TYPE_KEY = 'authType';

export const AuthGuard = (...authTypes: AuthType[]) => SetMetadata(AUTH_TYPE_KEY, authTypes);
