import { HttpException, HttpStatus, Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import {
  IJwtPayload,
  ILogin,
  ILoginCodeResponse,
  IRefreshToken,
  IResponseBase,
  ITokens,
  IVerifyToken,
  IVerifyCode,
} from '@yadli/domain';
import { UsersService } from '../users/users.service';
import { HashingService } from './jwt/hashing.service';
import { Environment } from '../../environments/environment.interface';
// import { NotificationService } from '../notification/notification.service';
import { RolesType } from './jwt/roles.decorator';

@Injectable()
export class AuthService {
  constructor(
    private readonly configService: ConfigService<Environment>,
    private readonly jwtService: JwtService,
    // private readonly notificationService: NotificationService,
    private readonly usersService: UsersService,
    private readonly hashingService: HashingService
  ) {}

  private generateCode(): number {
    const min = 10111;
    const max = 99999;
    const code = Math.floor(Math.random() * (max - min + 1)) + min;
    return code;
  }

  private async generateEmailCode(user: ILogin): Promise<ILoginCodeResponse | null> {
    const code = this.generateCode();
    const codeHashed = await this.hashingService.hash(code.toString());
    const update = await this.usersService.updateEmailCode({
      email: user.email,
      code: code,
      codeHashed: codeHashed,
    });
    return { email: update.email, code };
  }

  async login(userDto: ILogin): Promise<HttpStatus> {
    try {
      // Except Amin
      if (userDto.email == 'amin@yad.li') {
        const gen = await this.generateEmailCode({ email: userDto.email });
        if (gen) Logger.log(`LOGIN CODE: ${gen.code}`);
        return HttpStatus.OK;
      }

      throw new HttpException('TODO: implement new uer', HttpStatus.NOT_FOUND);

      // let newUser;
      // const user = await this.usersService.viewByEmail(userDto.email);

      // if (!user) {
      //   // new user
      //   newUser = await this.usersService.create(userDto);
      // }
      // if (user?.disabled) {
      //   return HttpStatus.FORBIDDEN;
      // }

      // if (newUser || user) {
      //   const gen = await this.generateEmailCode(userDto);
      //   if (gen?.email) {
      //     await this.notificationService.sendEmailToken(gen.email, gen.code);
      //   }
      // }

      // return HttpStatus.OK;
    } catch (error) {
      Logger.error(error);
      throw new HttpException('', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async verifyCode(userDto: IVerifyCode) {
    try {
      const user = await this.usersService.viewByEmail(userDto.email);
      if (!user) {
        return HttpStatus.FORBIDDEN;
      }

      const codeIsValid = await this.hashingService.compare(userDto.code.toString(), user.emailActivationToken!);
      if (!codeIsValid) {
        return HttpStatus.UNAUTHORIZED;
      }

      return await this.generateTokens(user.email);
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
      return this.generateTokens(user.email);
    } catch (err) {
      throw new UnauthorizedException(err);
    }
  }

  async tokenVerify(model: IVerifyToken) {
    return await this.jwtService.verifyAsync(model.token, { secret: this.configService.get('jwtSecretKey') }).then(
      () => {
        const response: IResponseBase = {
          success: true,
          message: 'token valid.',
        };
        return response;
      },
      () => {
        const response: IResponseBase = {
          success: false,
          message: 'token invalid!',
        };
        return response;
      }
    );
  }

  private async generateTokens(email: string) {
    const [accessToken, refreshToken] = await Promise.all([
      this.signToken<Partial<IJwtPayload>>(email, this.configService.get('jwtAccessTokenTtl')!),
      this.signToken(email, this.configService.get('jwtRefreshTokenTtl')!),
    ]);
    const response: ITokens = {
      accessToken,
      refreshToken,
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
