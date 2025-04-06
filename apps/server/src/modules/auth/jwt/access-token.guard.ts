import { CanActivate, ExecutionContext, HttpStatus, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Environment } from '../../../environments/environment.interface';

export const REQUEST_USER_KEY = 'user';
export const TYPE_TOKEN_BEARER = 'Bearer';

@Injectable()
export class AccessTokenGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService, private configService: ConfigService<Environment>) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    const token = this.extractTokenFromHeader(request);
    if (!token) {
      throw new UnauthorizedException();
    }

    try {
      const payload = await this.jwtService.verifyAsync(token, { secret: this.configService.get('jwtSecretKey') });
      request[REQUEST_USER_KEY] = payload;
    } catch (err) {
      throw new UnauthorizedException(HttpStatus.UNAUTHORIZED, err!);
    }
    return true;
  }

  private extractTokenFromHeader(request: any): string | undefined {
    const authorizationHeader = request.headers['authorization']; // Access the 'authorization' header directly

    if (authorizationHeader) {
      const [type, token] = authorizationHeader.split(' ');
      return type === TYPE_TOKEN_BEARER ? token : undefined; // Check if the type is 'Bearer'
    }

    return undefined;
  }
}
