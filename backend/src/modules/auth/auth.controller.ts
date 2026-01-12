import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import type { LoginDto, VerifyCodeDto, RefreshTokenDto, VerifyTokenDto } from '@shared/dist';
import { AuthGuard, RolesType } from './jwt/roles.decorator';

@AuthGuard(RolesType.Public)
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  public async login(@Body() payload: LoginDto) {
    return await this.authService.login(payload);
  }

  @Post('verify-code')
  public async verifyCode(@Body() payload: VerifyCodeDto) {
    return await this.authService.verifyCode(payload);
  }

  @Post('refresh-token')
  public async refreshTokens(@Body() payload: RefreshTokenDto) {
    return await this.authService.refreshTokens(payload);
  }

  @Post('verify-token')
  public async verifyToken(@Body() token: VerifyTokenDto) {
    return await this.authService.tokenVerify(token);
  }
}
