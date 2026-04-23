import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import * as bcrypt from 'bcrypt';
import { RegisterDto } from './dto/register.dto';
import { JwtService } from '@nestjs/jwt'; 

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService 
  ) {}

 
  async register(data: RegisterDto) {
    const existingUser = await this.prisma.user.findUnique({
      where: { email: data.email },
    });
    
    if (existingUser) {
      throw new BadRequestException('Пользователь с таким email уже существует');
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const newUser = await this.prisma.user.create({
      data: {
        email: data.email,
        password: hashedPassword, // Сохраняем ХЭШ, а не сам пароль!
      },
    });

    //  ВАЖНО: Удаляем пароль из объекта перед тем, как вернуть его клиенту
    // ВАЖНО: Отделяем пароль от остальных данных
    // Мы вытаскиваем password в отдельную переменную, 
    // а всё остальное (...userWithoutPassword) собираем в новый объект
    const { password, ...userWithoutPassword } = newUser;
    
    // Возвращаем новый безопасный объект!
    return userWithoutPassword;
    
  }

  
  async login(data: RegisterDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: data.email },
    });

   
    if (!user) {
      throw new UnauthorizedException('Неверный email или пароль');
    }

   
    const isPasswordValid = await bcrypt.compare(data.password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Неверный email или пароль');
    }
    const payload = { sub: user.id, email: user.email, role: user.role };

    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}