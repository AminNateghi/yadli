import { CanActivate, ExecutionContext, Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { ROLES_KEY, RolesType } from './roles.decorator';

export const REQUEST_USER_KEY = 'user';
export const TYPE_TOKEN_BEARER = 'Bearer';

@Injectable()
export class AuthenticationGuard implements CanActivate {
  private static readonly defaultRoleType = RolesType.User;

  constructor(
    private readonly reflector: Reflector,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const rolesTypes = this.getRolesTypes(context);
    const guards = this.mapRolesTypesToGuards(rolesTypes);

    let lastError = null;

    for (const guard of guards) {
      try {
        if (await guard.canActivate(context)) {
          return true;
        }
      } catch (error) {
        lastError = error ?? null;
      }
    }

    throw lastError || new UnauthorizedException('Unauthorized');
  }

  private getRolesTypes(context: ExecutionContext): RolesType[] {
    return (
      this.reflector.getAllAndOverride<RolesType[]>(ROLES_KEY, [context.getHandler(), context.getClass()]) ?? [
        AuthenticationGuard.defaultRoleType,
      ]
    );
  }

  private mapRolesTypesToGuards(authTypes: RolesType[]): CanActivate[] {
    return authTypes.flatMap(type => {
      switch (type) {
        case RolesType.User:
          return { canActivate: (ctx: ExecutionContext) => this.validateAccessToken(ctx) };
        case RolesType.Admin:
          return { canActivate: (ctx: ExecutionContext) => this.validateAccessToken(ctx) };
        case RolesType.Public:
          return { canActivate: () => true };
        default:
          throw new Error(`Unsupported auth type: ${type}`);
      }
    });
  }

  private async validateAccessToken(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = this.extractTokenFromHeader(request);

    if (!token) {
      throw new UnauthorizedException('Missing Bearer token in Authorization header');
    }

    try {
      const payload = await this.jwtService.verifyAsync(token, {
        secret: this.configService.get<string>('jwtSecretKey'),
        audience: this.configService.get<string>('jwtTokenAudience'),
        issuer: this.configService.get<string>('jwtTokenIssuer'),
      });

      request[REQUEST_USER_KEY] = payload;
      return true;
    } catch (err) {
      Logger.error('JWT Verification Failed', err);
      throw new UnauthorizedException('Invalid or expired token');
    }
  }

  private extractTokenFromHeader(request: any): string | undefined {
    const authorizationHeader = request.headers?.authorization;

    if (authorizationHeader?.startsWith(TYPE_TOKEN_BEARER)) {
      return authorizationHeader.split(' ')[1];
    }

    return undefined;
  }
}
