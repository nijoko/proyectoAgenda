// server/src/app.module.ts
import { Module } from '@nestjs/common';
import { CalendarController } from './calendar/calendar.controller';
import { CalendarService } from './calendar/calendar.service';
import { AuthController } from './auth/auth.controller';
import { AuthService } from './auth/auth.service';

// 1. Nombre corregido (con una "s")
import { ProfesionalAuthModule } from './profesional-auth/profesional-auth.module';
import { ProfesionalesController } from './api/profesionales.controller';
import { DisponibilidadController } from './api/disponibilidad.controller';
import { EspecialidadesController } from './api/especialidades.controller';
import { DisponibilidadService } from './api/disponibilidad.service';
import {UbicacionesController} from './api/ubicaciones.controller';

@Module({
  // 2. Usar el nombre correcto
  imports: [ProfesionalAuthModule],
  controllers: [UbicacionesController, CalendarController, AuthController, ProfesionalesController, DisponibilidadController, EspecialidadesController],
  providers: [CalendarService, AuthService, DisponibilidadService],
})
// 3. Sintaxis corregida
export class AppModule {}