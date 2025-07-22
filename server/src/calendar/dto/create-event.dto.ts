import { IsEmail, IsString } from 'class-validator';

export class CreateEventDto {
  @IsString()
  nombre: string;

  @IsEmail()
  email: string;
  
  @IsString()
  especialidad: string;

  @IsString()
  motivo: string;

  // Nuevo campo para el ID de la disponibilidad seleccionada
  @IsString()
  disponibilidad: string;

  @IsString()
  ubicacion: string; // Campo para la ubicación del evento

  @IsString()
  rut: string; // Campo para el RUT del profesional
}