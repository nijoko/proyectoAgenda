import { Body, Controller, Post, Delete, Get, Query } from '@nestjs/common';
import { DisponibilidadService } from './disponibilidad.service';

import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

@Controller('api/disponibilidad')
export class DisponibilidadController {
  constructor(private readonly disponibilidadService: DisponibilidadService) {}

  @Post()
  async crear(@Body() body: { professional_id: number; start_time: string; end_time: string; google_event_id: string }) {
    return this.disponibilidadService.crearDisponibilidad(body);
  }

  @Delete()
  async eliminar(@Body() body: { google_event_id: string }) {
    return this.disponibilidadService.eliminarDisponibilidad(body.google_event_id);
  }
    // NUEVO: Obtener disponibilidades por profesional
  @Get()
  async findDisponibilidad(@Query('profesionalId') profesionalId: string) {
    if (!profesionalId) return [];
    return prisma.availability.findMany({
      where: { professional_id: Number(profesionalId) },
      orderBy: { start_time: 'asc' }
    });
  }
}