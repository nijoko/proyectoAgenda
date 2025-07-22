import { Controller, Get } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

@Controller('api/ubicaciones')
export class UbicacionesController {
  @Get()
  async getUbicaciones() {
    return prisma.ubicacion.findMany({
      orderBy: { sede: 'asc' }
    });
  }
}