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

    const { disponibilidad, nombre, email, motivo, especialidad } = eventDto;
    const slot = await prisma.availability.findUnique({
      where: { id: Number(disponibilidad) },
      include: { professional: true }
    });
    if (!slot) throw new BadRequestException("Horario no disponible");

    // Crea el evento usando los datos del slot
    await this.calendarService.createEvent({
      nombre,
      email,
      motivo,
      especialidad,
      start_time: slot.start_time,
      end_time: slot.end_time,
    }, accessToken);

    // Elimina la disponibilidad reservada
    await prisma.availability.delete({ where: { id: Number(disponibilidad) } });

    return { ok: true };
  }
}