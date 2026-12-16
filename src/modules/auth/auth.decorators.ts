// Создаем кастомные(собственные) декораторы для Nest модулей: @Public и @Roles
// Они нужны, чтобы вешать методы controller невидимые "маркеры"(метаданные) о правилах доступа

// SetMetadata - это встроенная функция NestJS, которая приклеивает к методу иили классу пару ключ-значение(те самые метаданные)
import { SetMetadata } from '@nestjs/common';

import { ROLE } from '../users/enums/role.enum.js';

// PUBLIC_KEY - это переменная, которая зранит название "маркера"(наклейки), которы мы будет привязывать к методу в controller
export const PUBLIC_KEY = 'isPublic';
// Public - это кастомный декторатор. Когда мы привяжем @Public() над методом controller, он приклеит метку isPublic: true
// Охранник(Guard) увидит ее и пропустит пользователя без проверки JWT токена(например процесс регистрации)
export const Public = () => SetMetadata(PUBLIC_KEY, true);

// ROLES_KEY - переменная, хранящая название наклейки "roles"
export const ROLES_KEY = 'roles';
// @Roles(ROLE.ADMIN, ROLE.AGENT)
// ...roles => roles === [ROLE.ADMIN, ROLE.AGENT]
// Декоратор Roles принимает список ролей через запяткую. И когда мы его используйем например  @Roles(ROLE.ADMIN)
// приклеит к какому-то маршруту или методу метку roles: "ADMIN"
export const Roles = (...roles: ROLE[]) => SetMetadata(ROLES_KEY, roles);
