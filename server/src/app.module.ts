// server/src/app.module.ts
import { Module } from '@nestjs/common';
import { CalendarController } from './calendar/calendar.controller';
import { CalendarService } from './calendar/calendar.service';
import { AuthController } from './auth/auth.controller';
import { AuthService } from './auth/auth.service';

@Module({
  imports: [],
  controllers: [CalendarController, AuthController],
  providers: [CalendarService, AuthService],
})
export class AppModule {}