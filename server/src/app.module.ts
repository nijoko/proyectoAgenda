// server/src/app.module.ts
import { Module } from '@nestjs/common';
import { CalendarController } from './calendar/calendar.controller';
import { CalendarService } from './calendar/calendar.service';
import { AuthController } from './auth/auth.controller';
import { AuthService } from './auth/auth.service';
// 1. Nombre corregido (con una "s")
import { ProfesionalAuthModule } from './profesional-auth/profesional-auth.module';

@Module({
  // 2. Usar el nombre correcto
  imports: [ProfesionalAuthModule],
  controllers: [CalendarController, AuthController],
  providers: [CalendarService, AuthService],
})
// 3. Sintaxis corregida
export class AppModule {}