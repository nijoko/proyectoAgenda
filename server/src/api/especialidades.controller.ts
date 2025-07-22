import { Controller, Get, Param } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

@Controller('api/especialidades')
export class EspecialidadesController {
  @Get()
  async findAll() {
    return prisma.specialty.findMany();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return prisma.specialty.findUnique({
      where: { id: Number(id) },
      select: {
        id: true,
        name: true,
        base_price: true,
        session_duration: true
      }
    });
  }
}