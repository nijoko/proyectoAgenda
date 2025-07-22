"use client";
import { useState, useEffect } from "react";
import { api } from "../utils/api";

type Especialidad = {
  id: string;
  name: string;
  base_price: number;  // Agregar el precio base
};

// ...existing imports...
type Profesional = {
  id: string;
  user: { name: string; email: string };
};
type Disponibilidad = {
  id: string;
  start_time: string;
  end_time: string;
};

export default function AgendarHora() {
  const [precioBase, setPrecioBase] = useState<number | null>(null);
  const [form, setForm] = useState({ 
    nombre: "",
    rut: "",
    email: "",
    profesional: "",
    especialidad: "",
    disponibilidad: "",
    motivo: "",
    ubicacion: "" 
  });
  // Agregar estado para ubicaciones
  const [ubicaciones, setUbicaciones] = useState([]);
  const [ubicacionesLoading, setUbicacionesLoading] = useState(true);

  const [profesionales, setProfesionales] = useState<Profesional[]>([]);
  const [profesionalesLoading, setProfesionalesLoading] = useState(false);
  const [profesionalesError, setProfesionalesError] = useState<string | null>(null);

  const [disponibilidad, setDisponibilidad] = useState<Disponibilidad[]>([]);
  const [disponibilidadLoading, setDisponibilidadLoading] = useState(false);
  const [disponibilidadError, setDisponibilidadError] = useState<string | null>(null);
    
  const [especialidades, setEspecialidades] = useState<Especialidad[]>([]);
  const [especialidadesLoading, setEspecialidadesLoading] = useState(true);
  const [especialidadesError, setEspecialidadesError] = useState<string | null>(null);

  const [enviado, setEnviado] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
    // En el mismo archivo, junto a los otros useEffect
  useEffect(() => {
    const fetchUbicaciones = async () => {
      try {
        const response = await api('/api/ubicaciones');
        if (!response.ok) throw new Error('Error al cargar ubicaciones');
        const data = await response.json();
        setUbicaciones(data);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setUbicacionesLoading(false);
      }
    };

    fetchUbicaciones();
  }, []);

  useEffect(() => {
    const fetchEspecialidades = async () => {
      setEspecialidadesLoading(true);
      setEspecialidadesError(null);
      try {
        const response = await api('/api/especialidades', {
          method: 'GET',
        });
        if (!response.ok) {
          throw new Error('Error al cargar especialidades');
        }
        const data = await response.json();
        setEspecialidades(data);
      } catch (err) {
        setEspecialidadesError('No se pudieron cargar las especialidades');
      } finally {
        setEspecialidadesLoading(false);
      }
    };
    fetchEspecialidades();
  }, []);

  
  const handleEspecialidadChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const especialidadId = e.target.value;
    
    // Resetear estados
    setForm(prev => ({ ...prev, especialidad: especialidadId, profesional: "", disponibilidad: "" }));
    setProfesionales([]);
    setDisponibilidad([]);
    setPrecioBase(null);

    // Si no hay especialidad seleccionada, salir
    if (!especialidadId) return;

    try {
      // Obtener detalles de la especialidad incluyendo el precio
      const response = await api(`/api/especialidades/${especialidadId}`);
      if (!response.ok) throw new Error("Error al cargar detalles de especialidad");
      const especialidad = await response.json();
      
      // Establecer el precio base
      if (especialidad && typeof especialidad.base_price === 'number') {
        setPrecioBase(especialidad.base_price);
      }

      // Cargar profesionales
      setProfesionalesLoading(true);
      const profResponse = await api(`/api/profesionales?especialidadId=${especialidadId}`);
      if (!profResponse.ok) throw new Error("Error al cargar profesionales");
      const profesionalesData = await profResponse.json();
      setProfesionales(profesionalesData);
    } catch (error) {
      console.error('Error:', error);
      setProfesionalesError("No se pudieron cargar los profesionales");
    } finally {
      setProfesionalesLoading(false);
    }
  };
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleProfesionalChange = async (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const profesionalId = e.target.value;
    setForm({ ...form, profesional: profesionalId, disponibilidad: "" });
    setDisponibilidad([]);
    if (!profesionalId) return;

    setDisponibilidadLoading(true);
    setDisponibilidadError(null);
    try {
      const response = await api(`/api/disponibilidad?profesionalId=${profesionalId}`);
      if (!response.ok) throw new Error("Error al cargar disponibilidad");
      const data = await response.json();
      setDisponibilidad(data);
    } catch {
      setDisponibilidadError("No se pudo cargar la disponibilidad");
    } finally {
      setDisponibilidadLoading(false);
    }
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await api('/api/crear-evento', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          nombre: form.nombre,
          rut: form.rut,
          ubicacion: form.ubicacion,
          email: form.email,
          especialidad: form.especialidad,
          profesional: form.profesional,
          disponibilidad: form.disponibilidad,
          motivo: form.motivo,
          precio: precioBase
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Error al agendar la cita');
      }

      setEnviado(true);
      setForm({ nombre: "", rut: "", email: "", profesional: "", especialidad: "", disponibilidad: "", motivo: "", ubicacion: "" });

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] bg-white px-4">
      <section className="max-w-md w-full bg-gray-100 rounded-xl shadow-lg p-8 mt-10">
        <h2 className="text-2xl font-bold text-blue-800 mb-6 text-center">Agendar Hora</h2>
        {enviado ? (
          <div className="text-green-600 text-center font-semibold">
            ¡Tu solicitud ha sido enviada! Pronto nos pondremos en contacto.
          </div>
        ) : (
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <input
              type="text"
              name="nombre"
              placeholder="Nombre"
              value={form.nombre}
              onChange={handleChange}
              required
              className="Input-primary"
            />
            <input
              type="text"
              name="rut"
              placeholder="RUT (formato: 12345678-9)"
              value={form.rut}
              onChange={handleChange}
              required
              className="Input-primary"
            />
            <input
              type="email"
              name="email"
              placeholder="Correo electrónico"
              value={form.email}
              onChange={handleChange}
              required
              className="Input-primary"
            />
            <select
              name="ubicacion"
              value={form.ubicacion}
              onChange={handleChange}
              required
              className="Input-primary"
              disabled={ubicacionesLoading}
            >
              <option value="">Seleccione ubicación</option>
              {ubicaciones.map((ubicacion: any) => (
                <option key={ubicacion.id} value={ubicacion.id}>{ubicacion.sede}</option>
              ))}
            </select>
            <select
              name="especialidad"
              value={form.especialidad}
              onChange={handleEspecialidadChange}
              required
              className="Input-primary"
              disabled={especialidadesLoading}
            >
              <option value="">Seleccione especialidad</option>
              {especialidades.map(opt => (
                <option key={opt.id} value={opt.id}>{opt.name}</option>
              ))}
            </select>
            {/* Mostrar precio base */}
            {precioBase !== null && (
              <div className="bg-blue-50 p-3 rounded-lg text-blue-800 font-medium">
                Precio de la sesión: ${typeof precioBase === 'number' ? precioBase.toLocaleString('es-CL') : '0'} CLP
              </div>
            )}

            {profesionales.length > 0 && (
              <select
                name="profesional"
                value={form.profesional}
                onChange={handleProfesionalChange}
                required
                className="Input-primary"
                disabled={profesionalesLoading}
              >
                <option value="">Seleccione profesional</option>
                {profesionales.map(opt => (
                  <option key={opt.id} value={opt.id}>{opt.user.name}</option>
                ))}
              </select>
            )}

            {disponibilidad.length > 0 && (
              <select
                name="disponibilidad"
                value={form.disponibilidad}
                onChange={handleChange}
                required
                className="Input-primary"
                disabled={disponibilidadLoading}
              >
                <option value="">Seleccione horario disponible</option>
                {disponibilidad.map(opt => (
                  <option key={opt.id} value={opt.id}>
                    {new Date(opt.start_time).toLocaleString()} - {new Date(opt.end_time).toLocaleTimeString()}
                  </option>
                ))}
              </select>
            )}
            <textarea
              name="motivo"
              placeholder="Motivo de la consulta"
              value={form.motivo}
              onChange={handleChange}
              required
              rows={4}
              className="Input-primary"
            />
            {error && (
              <div className="text-red-600 text-sm bg-red-100 p-2 rounded">
                ⚠️ {error}
              </div>
            )}
            <button
              type="submit"
              disabled={isLoading}
              className={`bg-blue-600 text-white font-semibold py-3 rounded-lg transition ${
                isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-800'
              }`}
            >
              Reservar Hora
            </button>
          </form>
        )}
      </section>
    </div>
  );
}