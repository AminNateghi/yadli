import { CanActivate, ExecutionContext, HttpStatus, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
// import { ConfigService } from '@nestjs/config';
// import { environment } from '../../../environments/environment';

export const REQUEST_USER_KEY = 'user';
export const TYPE_TOKEN_BEARER = 'Bearer';

@Injectable()
export class AccessTokenGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService, private configService: ConfigService) {}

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
      throw new UnauthorizedException(HttpStatus.UNAUTHORIZED, err);
    }
    return true;
  }

  private extractTokenFromHeader(request: Request): string | undefined {
    const t = request.headers['authorization'];
    if (t) {
      const [type, token] = request.headers['authorization'].split(' ') ?? [];
      return type === 'Bearer' ? token : undefined;
    } else return undefined;
  }
}
