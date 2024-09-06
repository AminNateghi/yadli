import { HttpException, HttpStatus, Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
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
// import { ConfigService } from '@nestjs/config';
import { environment } from '../../environments/environment';

@Injectable()
export class AuthService {
  constructor(
    // private readonly configService: ConfigService,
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
      const configService1 = environment.jwtTokenAudience;
      const configService2 = environment.jwtTokenAudience;
      Logger.log('env: ' + configService1);
      Logger.log('env: ' + configService2);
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
        secret: environment.jwtSecretKey,
        audience: environment.jwtTokenAudience,
        issuer: environment.jwtTokenIssuer,
      });
      const user = await this.usersService.findByEmail(email);
      return this.generateTokens(user);
    } catch (err) {
      throw new UnauthorizedException(err);
    }
  }

  async tokenVerify(model: ITokenVerify) {
    return await this.jwtService.verifyAsync(model.token, { secret: environment.jwtSecretKey }).then(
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
    Logger.log('token ttl:', environment.jwtTokenAudience);

    const [accessToken, refreshToken] = await Promise.all([
      this.signToken<Partial<IJwtPayload>>(user.email, environment.jwtAccessTokenTtl),
      this.signToken(user.email, environment.jwtRefreshTokenTtl),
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
        audience: environment.jwtTokenAudience,
        issuer: environment.jwtTokenIssuer,
        secret: environment.jwtSecretKey,
        expiresIn,
      }
    );
  }
}
