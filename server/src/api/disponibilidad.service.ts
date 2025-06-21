import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

@Injectable()
export class DisponibilidadService {
  async crearDisponibilidad(data: {
    professional_id: number;
    start_time: string;
    end_time: string;
    google_event_id: string;
  }) {
    return prisma.availability.create({
      data: {
        professional_id: data.professional_id,
        start_time: new Date(data.start_time),
        end_time: new Date(data.end_time),
        google_event_id: data.google_event_id,
      },
    });
  }

  async eliminarDisponibilidad(google_event_id: string) {
    return prisma.availability.deleteMany({
      where: { google_event_id },
    });
  }
}