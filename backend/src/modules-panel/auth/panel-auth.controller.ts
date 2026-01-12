import { Controller, Post, Body } from '@nestjs/common';
import { PanelAuthService } from './panel-auth.service';
import type { VerifyCodeDto, RefreshTokenDto, VerifyTokenDto, PanelLoginDto } from '@shared/dist';
import { AuthGuard, RolesType } from '@modules/auth/jwt/roles.decorator';

@AuthGuard(RolesType.Public)
@Controller('panel/auth')
export class PanelAuthController {
  constructor(private readonly authService: PanelAuthService) {}

  @Post('login')
  public async login(@Body() payload: PanelLoginDto) {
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
