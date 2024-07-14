import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ILogin, IRefreshToken, IUserCreate } from '@yadli/domain';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  public async register(@Body() model: IUserCreate) {
    return await this.authService.register(model);
  }

  @Post('login')
  public async login(@Body() model: ILogin) {
    return await this.authService.login(model);
  }

  @Post('refreshToken')
  public async refreshTokens(@Body() refreshToken: IRefreshToken) {
    return await this.authService.refreshTokens(refreshToken);
  }
}
