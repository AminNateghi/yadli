import { HttpException, HttpStatus, Injectable, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import {
  type JwtPayloadDto,
  type LoginDto,
  type LoginCodeResponseDto,
  type RefreshTokenDto,
  type TokensDto,
  type VerifyTokenDto,
  type VerifyCodeDto,
  LoginCheckDto,
  PanelLoginDto,
} from '@shared/dist';
import { Environment } from '../../environments/environment.interface';
import { HashingService } from '@modules/auth/jwt/hashing.service';
import { RolesType } from '@modules/auth/jwt/roles.decorator';
import { NotificationService } from '@modules/notification/notification.service';
import { UsersService } from '@modules/users/users.service';

@Injectable()
export class PanelAuthService {
  constructor(
    private readonly configService: ConfigService<Environment>,
    private readonly jwtService: JwtService,
    private readonly notificationService: NotificationService,
    private readonly usersService: UsersService,
    private readonly hashingService: HashingService
  ) {}

  private generateCode(): number {
    const min = 10111;
    const max = 99999;
    const code = Math.floor(Math.random() * (max - min + 1)) + min;
    return code;
  }

  private async generateEmailCode(user: LoginDto): Promise<LoginCodeResponseDto | null> {
    const code = this.generateCode();
    const codeHashed = await this.hashingService.hash(code.toString());
    const update = await this.usersService.updateEmailCode({
      email: user.email,
      code: code,
      codeHashed: codeHashed,
    });
    return { email: update.email, code };
  }

  async login(payload: PanelLoginDto): Promise<HttpStatus> {
    try {
      let user: LoginCheckDto | null = null;
      const email = this.configService.get('panelEmail');
      const userName = this.configService.get('panelUserName');
      const pass = this.configService.get('panelPassword');

      if (payload.userName === userName && payload.password === pass) {
        user = {
          defaultLanguage: 'en',
          disabled: false,
          email: email,
          emailActivationToken: '',
          emailConfirmed: true,
          mobileConfirmed: true,
        };
      }

      if (!user) {
        throw new HttpException('User dose not exist!', HttpStatus.FORBIDDEN);
      }

      // Generate an email code for both new and existing users
      const gen = await this.generateEmailCode({ email });
      if (gen?.email) {
        try {
          const mode = process.env.NODE_ENV;
          if (mode == 'production') await this.notificationService.sendEmailToken(gen.email, gen.code, 'en');
        } catch (error) {
          Logger.log(`Error on NotificationService.SendEmail:`, error);
        }

        // Log the code for local development/testing purposes
        Logger.log(`TOKEN >> ${gen.code}`);
      }

      return HttpStatus.OK;
    } catch (error) {
      Logger.error(error);
      // Re-throw the specific exception or a generic one if it's an unknown error
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('An unexpected error occurred during login', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async verifyCode(userDto: VerifyCodeDto) {
    try {
      const email = this.configService.get('panelEmail');

      const user = await this.usersService.viewByEmail(email);
      if (!user) {
        return HttpStatus.FORBIDDEN;
      }

      const codeIsValid = await this.hashingService.compare(String(userDto.code), user.emailActivationToken!);
      if (!codeIsValid) {
        return HttpStatus.UNAUTHORIZED;
      }

      // user login successfully, confirm email address and
      this.usersService.updateEmailConfirmed(user.email);

      return await this.generateTokens(user.email);
    } catch (error) {
      Logger.error(error);
      throw new HttpException('', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async refreshTokens(payload: RefreshTokenDto) {
    try {
      const { email } = await this.jwtService.verifyAsync<Pick<JwtPayloadDto, 'email'>>(payload.refreshToken, {
        secret: this.configService.get('jwtSecretKey'),
        audience: this.configService.get('jwtTokenAudience'),
        issuer: this.configService.get('jwtTokenIssuer'),
      });
      const user = await this.usersService.view(email);
      return this.generateTokens(user.email);
    } catch (err) {
      throw new HttpException('', HttpStatus.NOT_ACCEPTABLE);
    }
  }

  async tokenVerify(model: VerifyTokenDto) {
    return await this.jwtService.verifyAsync(model.token, { secret: this.configService.get('jwtSecretKey') }).then(
      () => {
        return HttpStatus.OK;
      },
      () => {
        return HttpStatus.NOT_ACCEPTABLE;
      }
    );
  }

  private async generateTokens(email: string) {
    const [accessToken, refreshToken] = await Promise.all([
      this.signToken<Partial<JwtPayloadDto>>(email, this.configService.get('jwtAccessTokenTtl')!),
      this.signToken(email, this.configService.get('jwtRefreshTokenTtl')!),
    ]);
    const response: TokensDto = {
      accessToken,
      TokensDto: refreshToken,
    };
    return response;
  }

  private async signToken<T>(email: string, expiresIn: number, payload?: T) {
    return await this.jwtService.signAsync(
      {
        email: email,
        role: RolesType.Admin,
        ...payload,
      },
      {
        audience: this.configService.get('jwtTokenAudience'),
        issuer: this.configService.get('jwtTokenIssuer'),
        secret: this.configService.get('jwtSecretKey'),
        expiresIn,
      }
    );
  }
}
