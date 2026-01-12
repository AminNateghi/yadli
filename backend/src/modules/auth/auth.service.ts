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
} from '@shared/dist';
import { UsersService } from '../users/users.service';
import { HashingService } from './jwt/hashing.service';
import { Environment } from '../../environments/environment.interface';
import { NotificationService } from '../notification/notification.service';
import { RolesType } from './jwt/roles.decorator';

@Injectable()
export class AuthService {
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

  async login(userDto: LoginDto): Promise<HttpStatus> {
    try {
      // First, try to find an existing user
      let user = await this.usersService.viewByEmail(userDto.email);
      let newUser = false;

      if (!user) {
        // If no user is found, create a new one
        await this.usersService.create(userDto);
        newUser = true;
      }

      // Check if the user is disabled
      if (user?.disabled) {
        throw new HttpException('User account is disabled', HttpStatus.FORBIDDEN);
      }

      // Generate an email code for both new and existing users
      const gen = await this.generateEmailCode(userDto);
      if (gen?.email) {
        try {
          const mode = process.env.NODE_ENV;
          const language = user?.defaultLanguage ?? 'fa-formal';
          if (mode == 'production') await this.notificationService.sendEmailToken(gen.email, gen.code, language);
        } catch (error) {
          Logger.log(`Error on NotificationService:`, error);
        }

        // Log the code for local development/testing purposes
        if (newUser) {
          Logger.log(`NEW USER TOKEN >> ${gen.email}: ${gen.code}`);
        } else {
          Logger.log(`EXIST USER TOKEN >> ${gen.email}: ${gen.code}`);
        }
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
      const user = await this.usersService.viewByEmail(userDto.email);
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
      refreshToken: refreshToken,
    };
    return response;
  }

  private async signToken<T>(email: string, expiresIn: number, payload?: T) {
    return await this.jwtService.signAsync(
      {
        email: email,
        role: RolesType.User,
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
