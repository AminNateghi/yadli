import { Controller, Post, Body, HttpStatus, HttpCode, Logger } from '@nestjs/common';
import { AuthService } from './auth.service';
import {
  IActivateEmail,
  ILogin,
  IRefreshToken,
  IResendActivationEmail,
  ITokenVerify,
  IUserCreate,
} from '@yadli/domain';
import { AuthGuard, AuthType } from './jwt/auth-guard.decorator';

@AuthGuard(AuthType.None)
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  public async register(@Body() payload: IUserCreate) {
    Logger.log('1:',payload);

    return await this.authService.register(payload);
  }

  @Post('login')
  public async login(@Body() payload: ILogin) {
    return await this.authService.login(payload);
  }

  @Post('refreshToken')
  public async refreshTokens(@Body() refreshToken: IRefreshToken) {
    return await this.authService.refreshTokens(refreshToken);
  }

  @Post('tokenVerify')
  public async tokenVerify(@Body() token: ITokenVerify) {
    return await this.authService.tokenVerify(token);
  }

  @Post('resendActivationEmail')
  public async resendActivationEmail(@Body() payload: IResendActivationEmail) {
    return await this.authService.resendActivationEmail(payload);
  }

  @Post('activateEmail')
  public async activateEmail(@Body() payload: IActivateEmail) {
    return await this.authService.activateEmail(payload);
  }
}
