// roles.guard - будет проверять роли пользователя, и помогать при авторизации. например: если маршрут, по которому
// пользователь делает запрос разреity только для role === "ADMIN", то пользователь с role === "CLIENT" получит ошибку
// т.к доступ ему будет запрещен

import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';

import { ROLES_KEY } from './auth.decorators.js';
import { ROLE } from '../users/enums/role.enum.js';

@Injectable()
class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    // Получаем массив из ролей,которые допустимы по вызванному пользователем запросу
    const roles = this.reflector.getAllAndOverride<ROLE[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!roles) {
      return true;
    } else {
      const user = context.switchToHttp().getRequest().user;

      // const animals = ["Pig", "Cat", "Dog"];
      // console.log(animals.includes("Dog")); // true
      // console.log(animals.includes("Tiger")); // false
      if (!user || !roles.includes(user.role)) {
        throw new ForbiddenException('Access denied');
      }

      return true;
    }
  }
}

export default RolesGuard;
