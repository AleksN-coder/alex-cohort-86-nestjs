import { Body, Controller, Post } from '@nestjs/common';

import AuthService from './auth.service.js';
import { Public } from './auth.decorators.js';
import { LoginRequestDto, LoginResponseDto } from './dto/index.js';

// http://localhost:3000/auth
@Controller('auth')
class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('login') // http://localhost:3000/auth/login
  async login(
    @Body() userLoginData: LoginRequestDto,
  ): Promise<LoginResponseDto> {
    return await this.authService.login(userLoginData);
  }
}

export default AuthController;
