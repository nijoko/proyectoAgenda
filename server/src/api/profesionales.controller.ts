import { Controller, Get, Query } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

@Controller('api/profesionales')
export class ProfesionalesController {
  @Get()
  async findByEspecialidad(@Query('especialidadId') especialidadId: string) {
    return await prisma.professional.findMany({
      where: { specialty_id: Number(especialidadId) },
      select: { id: true, user: { select: { name: true, email: true } } }
    });
  }
}