import { Injectable } from '@nestjs/common';
import { google } from 'googleapis';
import { CreateEventDto } from './dto/create-event.dto';

@Injectable()
export class CalendarService {
  private calendar = google.calendar('v3');

  async createEvent(
    eventDto: CreateEventDto, 
    accessToken: string
  ) {
    try {
      const oauth2Client = new google.auth.OAuth2(
        process.env.GOOGLE_CLIENT_ID,
        process.env.GOOGLE_CLIENT_SECRET,
        process.env.GOOGLE_REDIRECT_URI
      );

      oauth2Client.setCredentials({ access_token: accessToken });

      const event = {
        summary: `Cita con ${eventDto.nombre}`,
        description: `Especialidad: ${eventDto.especialidad}\nMotivo: ${eventDto.motivo}\nEmail: ${eventDto.email}`,
        start: {
          dateTime: `${eventDto.fecha}T${eventDto.hora}:00`,
          timeZone: 'America/Santiago',
        },
        end: {
          dateTime: `${eventDto.fecha}T${eventDto.hora}:00`,
          timeZone: 'America/Santiago',
        },
        attendees: [{ email: eventDto.email }],
      };

      const response = await this.calendar.events.insert({
        calendarId: 'primary',
        requestBody: event,
        auth: oauth2Client,
      });

      return response.data;
    } catch (error) {
      console.error('Error detallado:', error.response?.data || error.message);
      throw new Error('No se pudo crear el evento en Google Calendar');
    }
  }
}