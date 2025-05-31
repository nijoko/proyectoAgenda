export class AgendarHoraEntity {
  public readonly nombre: string;
  public readonly email: string;
  public readonly especialidad: string;
  public readonly fecha: string; // ISO Date string, p.ej. "2025-05-29"
  public readonly hora: string;  // Formato "HH:mm"
  public readonly motivo: string;

  constructor(params: {
    nombre: string;
    email: string;
    especialidad: string;
    fecha: string;
    hora: string;
    motivo: string;
  }) {
    this.nombre = params.nombre.trim();
    this.email = params.email.trim();
    this.especialidad = params.especialidad.trim();
    this.fecha = params.fecha;
    this.hora = params.hora;
    this.motivo = params.motivo.trim();

    this.validate();
  }

  private validate() {
    if (!this.nombre) {
      throw new Error("El nombre es obligatorio");
    }
    if (!this.email || !this.isValidEmail(this.email)) {
      throw new Error("El email es inválido o está vacío");
    }
    if (!this.especialidad) {
      throw new Error("La especialidad es obligatoria");
    }
    if (!this.fecha) {
      throw new Error("La fecha es obligatoria");
    }
    if (!this.hora) {
      throw new Error("La hora es obligatoria");
    }
    if (!this.motivo) {
      throw new Error("El motivo es obligatorio");
    }
  }

  private isValidEmail(email: string): boolean {
    // Validación simple de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}
