import { Controller, Get } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

@Controller('api/especialidades')
export class EspecialidadesController {
  @Get()
  async findAll() {
    return await prisma.specialty.findMany({
      select: { id: true, name: true }
    });
  }
}