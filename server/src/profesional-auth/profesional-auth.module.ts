import { Module } from '@nestjs/common';
import { ProfesionalAuthController } from './profesional-auth.controller';
import { ProfesionalAuthService } from './profesional-auth.service';

@Module({
  controllers: [ProfesionalAuthController],
  providers: [ProfesionalAuthService],
})
export class ProfesionalAuthModule {}  // ¡Exportación correcta!