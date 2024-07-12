import { Controller, HttpStatus, Response, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ILogin, ITokenVerify, IUserCreate } from '@yadli/domain';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  public async register(@Body() createUserDto: IUserCreate) {
    return await this.authService.register(createUserDto);
  }

  @Post('login')
  public async login(@Response() res, @Body() model: ILogin) {
    return await this.authService.login(model).then((result) => {
      return res.status(HttpStatus.OK).json(result);
    });
  }

  @Post('verify')
  public async verify(@Body() model: ITokenVerify) {
    return await this.authService.verifyToken(model);
  }
}
