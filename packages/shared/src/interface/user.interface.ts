export interface LoginDto {
  email: string;
}

export interface VerifyCodeDto {
  email: string;
  code: number;
}

export interface LoginResponseDto {
  email: string;
}

export interface LoginCodeResponseDto {
  email: string;
  code: number;
}

export interface LoginCheckDto extends LoginDto {
  email: string;
  emailConfirmed: boolean;
  mobileConfirmed: boolean;
  emailActivationToken: string | null;
  disabled: boolean;
  defaultLanguage: string | null;
}

export interface LoginVerifyDto {
  email: string;
  emailActivationToken: string;
}

export interface ResendActivationEmailDto {
  email: string;
}

export interface ActivateEmailDto {
  token: string;
}

export interface UserDto {
  displayName: string | null;
  firstName: string | null;
  lastName: string | null;
  email: string;
  mobile: string | null;
}

export interface UserEmailActivationDto {
  displayName: string;
  firstName: string;
  lastName: string;
  email: string;
  emailConfirmed: boolean;
  emailActivationToken: string;
  mobile: string;
}

export interface UserResponseDto extends UserDto {
  createdAt: Date;
  defaultLanguage: string;
  defaultTheme: string;
  defaultVehicle: string;

  shouldNotification: boolean;
  shouldReminder: boolean;
  shouldFeedback: boolean;
}

export interface UserCreateDto extends UserDto {
  password: string;
}

export interface UserWithCodeDto {
  email: string;
  code: number;
  codeHashed: string;
}

export interface VerifyTokenDto {
  token: string;
}

export interface JwtPayloadDto {
  email: string;
}

export interface RefreshTokenDto {
  refreshToken: string;
}

export interface TokensDto {
  accessToken: string;
  refreshToken: string;
}

export interface UserDefaultRequestDto {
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
