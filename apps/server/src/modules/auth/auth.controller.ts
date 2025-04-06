import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ILogin, IVerifyCode, IRefreshToken, IVerifyToken } from '@yadli/domain';
import { AuthGuard, AuthType } from './jwt/auth-guard.decorator';

@AuthGuard(AuthType.None)
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  public async login(@Body() payload: ILogin) {
    return await this.authService.login(payload);
  }

  @Post('verifyCode')
  public async verifyCode(@Body() payload: IVerifyCode) {
    return await this.authService.verifyCode(payload);
  }

  @Post('refreshToken')
  public async refreshTokens(@Body() refreshToken: IRefreshToken) {
    return await this.authService.refreshTokens(refreshToken);
  }

  @Post('verifyToken')
  public async verifyToken(@Body() token: IVerifyToken) {
    return await this.authService.tokenVerify(token);
  }
}
