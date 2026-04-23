import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register') // POST /auth/register
  async register(@Body() body: RegisterDto) {
    return await this.authService.register(body);
  }
  
  @Post('login') // POST /auth/login
  async login(@Body() body: RegisterDto) {
    return await this.authService.login(body);
  }
}