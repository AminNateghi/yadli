import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { IJwtPayload } from './interfaces/jwt-payload.interface';
import { UsersService } from '../users/users.service';
import { envConfigService } from '../../shared/services/config.service';
import {
  ILogin,
  IResponseBase,
  IResponseBaseWithData,
  ITokenVerify,
  IUserCreate,
} from '@yadli/domain';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly usersService: UsersService
  ) {}

  async register(user: IUserCreate) {
    return await this.usersService.create(user);
  }

  async login(userDto: ILogin) {
    const result = await this.usersService.findByEmailPassword(
      userDto.email,
      userDto.password
    );
    if (!result) {
      const response: IResponseBase = {
        success: false,
        message: 'Wrong data!',
      };
      return response;
    }

    const token = this.createToken(userDto);
    const response: IResponseBaseWithData<string> = {
      success: true,
      data: token.accessToken,
    };
    return response;
  }

  async validateUserByPayload(payload: IJwtPayload): Promise<any> {
    return await this.usersService.findByEmail(payload.email);
  }

  async verifyToken(model: ITokenVerify): Promise<IResponseBase> {
    return await this.jwtService
      .verifyAsync(model.token, { secret: envConfigService.getSecretsKey() })
      .then(
        (result) => {
          const response: IResponseBase = {
            success: true,
            message: 'token valid.',
          };
          return response;
        },
        (error) => {
          const response: IResponseBase = {
            success: false,
            message: 'token invalid!',
          };
          return response;
        }
      );
  }

  private createToken(user: ILogin) {
    const accessToken = this.jwtService.sign(
      {
        email: user.email,
      },
      {
        secret: envConfigService.getSecretsKey(),
        expiresIn: envConfigService.getExpireTime(),
      }
    );

    return {
      accessToken,
    };
  }
}
