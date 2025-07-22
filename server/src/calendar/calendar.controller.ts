import { 
  Body, 
  Controller, 
  Post, 
  Headers, 
  UnauthorizedException, 
  BadRequestException 
} from '@nestjs/common';
import { CreateEventDto } from './dto/create-event.dto';
import { CalendarService } from './calendar.service';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

@Controller('api/calendar')
export class CalendarController {
  constructor(private readonly calendarService: CalendarService) {}

  @Post('crear-evento')
  async createEvent(
    @Body() eventDto: CreateEventDto,
    @Headers('authorization') authHeader: string,
  ) {
    if (!authHeader) {
      throw new UnauthorizedException('Token de acceso no proporcionado');
    }
    const accessToken = authHeader.split(' ')[1];

    const { disponibilidad, nombre, email, motivo, especialidad, ubicacion, rut } = eventDto;
    
    // Obtener detalles de la disponibilidad y el profesional
    const slot = await prisma.availability.findUnique({
      where: { id: Number(disponibilidad) },
      include: { 
        professional: {
          include: {
            user: true,
            specialty: true
          }
        }
      }
    });
    if (!slot) throw new BadRequestException("Horario no disponible");

    // Obtener detalles de la ubicación
    const ubicacionDetails = await prisma.ubicacion.findUnique({
      where: { id: Number(ubicacion) }
    });
    if (!ubicacionDetails) throw new BadRequestException("Ubicación no válida");

    // Crea el evento con todos los detalles
    await this.calendarService.createEvent({
      nombre,
      email,
      rut,
      motivo,
      especialidad: slot.professional.specialty.name,
      profesionalNombre: slot.professional.user.name,
      ubicacion: ubicacionDetails.sede,
      direccion: ubicacionDetails.direccion,
      precio: slot.professional.specialty.base_price ?? 0,
      start_time: slot.start_time,
      end_time: slot.end_time,
    }, accessToken);

    // Elimina la disponibilidad reservada
    await prisma.availability.delete({ where: { id: Number(disponibilidad) } });

    return { ok: true };
  }
}