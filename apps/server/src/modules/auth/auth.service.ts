import { HttpException, HttpStatus, Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import {
  IActivateEmail,
  IJwtPayload,
  ILogin,
  IRefreshToken,
  IResendActivationEmail,
  IResponseBase,
  IResponseToken,
  IResponseUser,
  ITokenVerify,
  IUserCreate,
} from '@yadli/domain';
import { UsersService } from '../users/users.service';
import { HashingService } from './jwt/hashing.service';
import { Environment } from '../../environments/environment.interface';
import { MailerService } from '@nestjs-modules/mailer';
import { NotificationService } from '../notification/notification.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly configService: ConfigService<Environment>,
    private readonly jwtService: JwtService,
    private readonly notificationService: NotificationService,
    private readonly usersService: UsersService,
    private readonly hashingService: HashingService
  ) {}

  async register(user: IUserCreate) {
    user.password = await this.hashingService.hash(user.password);
    return await this.usersService.create(user);
  }

  async login(userDto: ILogin) {
    try {
      const user = await this.usersService.viewWithPassword(userDto.email);
      if (!user) {
        return HttpStatus.NOT_FOUND;
      }
      if (user.disabled) {
        return HttpStatus.FORBIDDEN;
      }
      if (!user.emailConfirmed) {
        return HttpStatus.NOT_ACCEPTABLE;
      }

      if (!userDto.password) {
        return HttpStatus.UNPROCESSABLE_ENTITY;
      }

      const passwordIsValid = await this.hashingService.compare(userDto.password, user.password);
      if (!passwordIsValid) {
        return HttpStatus.UNAUTHORIZED;
      }

      const userView = await this.usersService.view(userDto.email);
      return await this.generateTokens(userView);
    } catch (error) {
      Logger.error(error);
      throw new HttpException('', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async refreshTokens(refreshTokenDto: IRefreshToken) {
    try {
      const { email } = await this.jwtService.verifyAsync<Pick<IJwtPayload, 'email'>>(refreshTokenDto.refreshToken, {
        secret: this.configService.get('jwtSecretKey'),
        audience: this.configService.get('jwtTokenAudience'),
        issuer: this.configService.get('jwtTokenIssuer'),
      });
      const user = await this.usersService.view(email);
      return this.generateTokens(user);
    } catch (err) {
      throw new UnauthorizedException(err);
    }
  }

  async tokenVerify(model: ITokenVerify) {
    return await this.jwtService.verifyAsync(model.token, { secret: this.configService.get('jwtSecretKey') }).then(
      result => {
        const response: IResponseBase = {
          success: true,
          message: 'token valid.',
        };
        return response;
      },
      error => {
        const response: IResponseBase = {
          success: false,
          message: 'token invalid!',
        };
        return response;
      }
    );
  }

  async resendActivationEmail(payload: IResendActivationEmail) {
    try {
      const user = await this.usersService.findByEmail(payload.email);

      if (user) {
        // Construct activation link
        const host = this.configService.get('host');
        const from = this.configService.get('mailerAuthUser');
        const activationLink = `${host}/activate-email?token=${user.emailActivationToken}`;

        this.notificationService.sendEmail({
          to: user.email,
          from: `Yad.li <${from}>`,
          subject: 'فعالسازی ایمیل',
          template: 'activation-email',
          language: 'fa-formal',
          context: {
            activationLink,
          },
        });
      }
    } catch (error) {
      throw new HttpException('', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async activateEmail(payload: IActivateEmail) {
    try {
      const user = await this.usersService.findByEmailActivationToken(payload.token);
      if (user) {
        const result = await this.usersService.updateEmailConfirmed(user.email);
        return result.success ? HttpStatus.OK : HttpStatus.NOT_ACCEPTABLE;
      } else throw new HttpException('', HttpStatus.NOT_FOUND);
    } catch (error) {
      throw new HttpException('', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  private async generateTokens(user: IResponseUser) {
    const [accessToken, refreshToken] = await Promise.all([
      this.signToken<Partial<IJwtPayload>>(user.email, this.configService.get('jwtAccessTokenTtl')),
      this.signToken(user.email, this.configService.get('jwtRefreshTokenTtl')),
    ]);
    const response: IResponseToken = {
      accessToken,
      refreshToken,
    };
    return response;
  }

  private async signToken<T>(email: string, expiresIn: number, payload?: T) {
    return await this.jwtService.signAsync(
      {
        sub: email,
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
