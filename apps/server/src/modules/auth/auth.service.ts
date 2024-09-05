import { HttpException, HttpStatus, Inject, Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigType } from '@nestjs/config';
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
import jwtConfig from './jwt/jwt.config';

@Injectable()
export class AuthService {
  constructor(
    @Inject(jwtConfig.KEY)
    private readonly jwtConfiguration: ConfigType<typeof jwtConfig>,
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
        Logger.log('u not found:', userDto.email)
        throw new UnauthorizedException('User does not exists!');
      }

      if (!userDto.password) {
        Logger.log('u no password!')
        throw new UnauthorizedException('Need password!');
      }

      const passwordIsValid = await this.hashingService.compare(userDto.password, user.password);
      if (!passwordIsValid) {
        Logger.log('u incorrect password')
        throw new UnauthorizedException('Authentication failed. Wrong password');
      }

      const token = await this.generateTokens(user);
      Logger.log('u token ok')
      return token
    } catch (error) {
      Logger.log('ERROR:')
      Logger.error(error)
      throw new HttpException('', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async refreshTokens(refreshTokenDto: IRefreshToken) {
    try {
      const { email } = await this.jwtService.verifyAsync<Pick<IJwtPayload, 'email'>>(refreshTokenDto.refreshToken, {
        secret: this.jwtConfiguration.secret,
        audience: this.jwtConfiguration.audience,
        issuer: this.jwtConfiguration.issuer,
      });
      const user = await this.usersService.findByEmail(email);
      return this.generateTokens(user);
    } catch (err) {
      throw new UnauthorizedException(err);
    }
  }

  async tokenVerify(model: ITokenVerify) {
    return await this.jwtService.verifyAsync(model.token, { secret: this.jwtConfiguration.secret }).then(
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
    const [accessToken, refreshToken] = await Promise.all([
      this.signToken<Partial<IJwtPayload>>(user.email, this.jwtConfiguration.accessTokenTtl),
      this.signToken(user.email, this.jwtConfiguration.refreshTokenTtl),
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
        audience: this.jwtConfiguration.audience,
        issuer: this.jwtConfiguration.issuer,
        secret: this.jwtConfiguration.secret,
        expiresIn,
      }
    );
  }
}
