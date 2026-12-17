import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import PoliciesService from './policies.service.js';
import { PoliciesSaveDto } from './dto/index.js';
import { PoliciesDto } from './dto/index.js';
import { Roles } from '../auth/auth.decorators.js';
import { ROLE } from '../users/enums/role.enum.js';

// https:localhost:3000/policies
@Controller('policies')
class PoliciesController {
  constructor(private readonly service: PoliciesService) {}

  // отвечаем на запрос пользывателя на создание policies
  @Roles(ROLE.ADMIN, ROLE.AGENT)
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createPoliciesRequest(
    @Body() savePoliciesDto: PoliciesSaveDto,
  ): Promise<PoliciesDto> {
    return await this.service.createPolicy(savePoliciesDto);
  }

  // Получить всt активные policies
  @Roles(ROLE.ADMIN, ROLE.AGENT)
  @Get()
  async getAllActivePoliciesRequest(): Promise<PoliciesDto[]> {
    return await this.service.getAllActivePolicies();
  }

  // получить активный policies по id
  @Roles(ROLE.ADMIN, ROLE.AGENT, ROLE.CLIENT)
  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async getActivePoliciesByIdRequest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<PoliciesDto | null> {
    return await this.service.getActivePolicyById(id);
  }

  // Удалить policy по id
  @Roles(ROLE.ADMIN, ROLE.AGENT)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deletePolicyByIdRequest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    await this.service.deleteById(id);
  }

  @Put(':id/restore')
  @Roles(ROLE.ADMIN, ROLE.AGENT)
  @HttpCode(HttpStatus.NO_CONTENT)
  async restorePolicyByIdRequest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    await this.service.restoreById(id);
  }

  // Добавить policy for active car
  @Roles(ROLE.ADMIN, ROLE.AGENT)
  @Put(':policyId/add-car/:carId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async setPolicyToActiveCarRequest(
    @Param('policyId', ParseIntPipe) policyId: number,
    @Param('carId', ParseIntPipe) carId: number,
  ): Promise<void> {
    await this.service.addActiveCarToActivePolicy(policyId, carId);
  }
}

export default PoliciesController;
