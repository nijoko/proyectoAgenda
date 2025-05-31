import { 
  Body, 
  Controller, 
  Post, 
  Headers, 
  UnauthorizedException 
} from '@nestjs/common';
import { CreateEventDto } from './dto/create-event.dto';
import { CalendarService } from './calendar.service';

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

    return this.calendarService.createEvent(eventDto, accessToken);
  }
}