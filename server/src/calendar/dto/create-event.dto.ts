// server/src/calendar/dto/create-event.dto.ts
import { IsEmail, IsString } from 'class-validator';

export class CreateEventDto {
  @IsString()
  nombre: string;

  @IsEmail()
  email: string;
  
  @IsString()
  especialidad: string;

  @IsString()
  fecha: string;

  @IsString()
  hora: string;

  @IsString()
  motivo: string;
}