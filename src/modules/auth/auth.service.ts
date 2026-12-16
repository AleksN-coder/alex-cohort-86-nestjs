import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { User } from '../users/users.entity.js';
import { UsersService } from '../users/users.service.js';
import { LoginRequestDto, LoginResponseDto } from './dto/index.js';

@Injectable()
class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async login(userLoginData: LoginRequestDto): Promise<LoginResponseDto> {
    // Поиск пользователя по email
    const user: User | null = await this.usersService.getUserByEmail(
      userLoginData.email,
    );

    // Вызываем ошибку(исключение), если пользователь не найден по email
    if (!user || !user.active) {
      throw new UnauthorizedException('Incorrect email');
    }

    // Сравниваем незахешированный пароль, который прислал пользователь на логин запрос
    // и захешированный, находящийся в БД:
    // - если они совпадают, то в isPasswordCorrect будет true
    // - если они НЕ совпадают, то в isPasswordCorrect будет false
    const isPasswordCorrect: boolean = await bcrypt.compare(
      userLoginData.password, // незахешированный пароль(тот что прислал пользователь)
      user.password, // захешированный пароль, хранящийся в базе
    );

    // Вызываем ошибку, если пользователь прислал неверный пароль
    if (!isPasswordCorrect) {
      throw new UnauthorizedException('Incorrect password');
    }

    // Создаем новый access_token
    const token: string = await this.jwtService.signAsync({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    return { access_token: token };
  }
}

export default AuthService;
