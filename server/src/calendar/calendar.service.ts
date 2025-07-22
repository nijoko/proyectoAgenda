import { Injectable } from '@nestjs/common';
import { google } from 'googleapis';

@Injectable()
export class CalendarService {
  private calendar = google.calendar('v3');

  async createEvent(
    eventDto: {
      nombre: string;
      email: string;
      rut: string;
      motivo: string;
      especialidad: string;
      profesionalNombre: string;
      ubicacion: string;
      direccion: string;
      precio: number;
      start_time: Date;
      end_time: Date;
    },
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
        summary: `Cita con ${eventDto.profesionalNombre}`,
        description: `
Detalles de la Cita:
-------------------
Paciente: ${eventDto.nombre}
RUT: ${eventDto.rut}
Email: ${eventDto.email}
Especialidad: ${eventDto.especialidad}
Ubicación: ${eventDto.ubicacion}
Dirección: ${eventDto.direccion}
Precio: $${eventDto.precio.toLocaleString('es-CL')} CLP
Motivo: ${eventDto.motivo}
        `,
        start: {
          dateTime: eventDto.start_time.toISOString(),
          timeZone: 'America/Santiago',
        },
        end: {
          dateTime: eventDto.end_time.toISOString(),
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