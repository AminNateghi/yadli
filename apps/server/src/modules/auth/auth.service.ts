import { HttpException, HttpStatus, Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import {
  IJwtPayload,
  ILogin,
  IRefreshToken,
  IResponseBase,
  IResponseToken,
  ITokenVerify,
  IUserCreate,
} from '@yadli/domain';
import { UsersService } from '../users/users.service';
import { HashingService } from './jwt/hashing.service';
import { Environment } from '../../environments/environment.interface';

@Injectable()
export class AuthService {
  constructor(
    private readonly configService: ConfigService<Environment>,
    private readonly jwtService: JwtService,
    private readonly usersService: UsersService,
    private readonly hashingService: HashingService
  ) {}

  async register(user: IUserCreate) {
    user.password = await this.hashingService.hash(user.password);
    return await this.usersService.create(user);
  }

  async login(userDto: ILogin) {
    try {
      const user = await this.usersService.findByEmail(userDto.email);
      if (!user) {
        return HttpStatus.NOT_FOUND;
      }

      if (!userDto.password) {
        return HttpStatus.UNPROCESSABLE_ENTITY;
      }

      const passwordIsValid = await this.hashingService.compare(userDto.password, user.password);
      if (!passwordIsValid) {
        return HttpStatus.UNAUTHORIZED;
      }

      return await this.generateTokens(user);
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
      const user = await this.usersService.findByEmail(email);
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

  private async generateTokens(user: ILogin) {
    Logger.log('token ttl:', this.configService.get('jwtTokenAudience'));

    const [accessToken, refreshToken] = await Promise.all([
      this.signToken<Partial<IJwtPayload>>(user.email, this.configService.get('jwtAccessTokenTtl')),
      this.signToken(user.email, this.configService.get('jwtRefreshTokenTtl')),
    ]);
    const response: IResponseToken = {
      accessToken,
      refreshToken,
      user: {
        email: user.email,
      },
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
