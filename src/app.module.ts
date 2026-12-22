import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';

import AIModule from './modules/ai/ai.module.js';
import AuthModule from './modules/auth/auth.module.js';
import { CarsModule } from './modules/cars/cars.module.js';
import { PoliciesModule } from './modules/policies/policies.module.js';
import { UsersModule } from './modules/users/users.module.js';
import { DBModule } from './utils/db.js';
import AuthGuard from './modules/auth/auth.guard.js';
import RolesGuard from './modules/auth/roles.guard.js';

@Module({
  imports: [
    DBModule,
    AIModule,
    AuthModule,
    CarsModule,
    PoliciesModule,
    UsersModule,
  ],
  providers: [
    { provide: APP_GUARD, useClass: AuthGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
  ],
})
export class AppModule {}
