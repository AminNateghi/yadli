import { PanelVehicleDto } from './panel-vehicle.interface.js';

export interface PanelLoginDto {
  userName: string;
  password: string;
}

export interface PanelVerifyCodeDto {
  userName: string;
  code: number;
}

export interface PanelUserDto {
  id: string;
  firstName: string | null;
  lastName: string | null;
  displayName: string | null;
  email: string;
  emailConfirmed: boolean;
  mobile: string | null;
  mobileConfirmed: boolean;
  disabled: boolean;
  vehicles: PanelVehicleDto[] | null;
  defaultLanguage: string | null;
  defaultTheme: string | null;
  defaultVehicle: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface PanelUserCountDto {
  total: number;
  disabled: number;
  online: number;
}

export interface PanelUserNotificationDto {
  titleFa: string;
  titleEn: string;
  contentFa: string;
  contentEn: string;
  sendToDisabledUser: boolean;
  sendToNotConfirmedUserEmail: boolean;
  userId: string | null;
}
