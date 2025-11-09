import { SetMetadata } from '@nestjs/common';

export enum RolesType {
  Public = 0,
  Admin = 1,
  User = 2,
}

export const ROLES_KEY = 'roles';

export const AuthGuard = (...roles: RolesType[]) => SetMetadata(ROLES_KEY, roles);
