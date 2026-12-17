import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

const swaggerConfig = new DocumentBuilder()
  .setTitle('Insurance API')
  .setDescription('Backend API fro insurance project')
  .setVersion('1.0')
  .addBearerAuth()
  .addSecurityRequirements('bearer')
  .build();

export const createSwaggerDocument = (app: INestApplication) =>
  SwaggerModule.createDocument(app, swaggerConfig);
