import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';

import AuthService from './auth.service.js';
import AuthController from './auth.controller.js';
import AuthGuard from './auth.guard.js';
import RolesGuard from './roles.guard.js';
import { UsersModule } from '../users/users.module.js';

@Module({
  imports: [
    UsersModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: '1D' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, AuthGuard, RolesGuard],
  exports: [JwtModule, AuthGuard, RolesGuard],
})
class AuthModule {}

export default AuthModule;
