"use client";
import { useState } from "react";
/*import DropdownList from "../components/DropdownList";
import { MEDICAL_TYPE } from "../constants/medicalInfo";*/
import { api } from "../utils/api";

const ESPECIALIDADES = [
  { value: "", label: "Seleccione especialidad" },
  { value: "Kinesiologo", label: "Kinesiólogo" },
  { value: "Fonoaudiologo", label: "Fonoaudiólogo" },
  { value: "Psicologo", label: "Psicólogo" },
];

export default function AgendarHora() {
  const [form, setForm] = useState({ 
    nombre: "", 
    email: "",
    especialidad: "",
    fecha: "", 
    hora: "",
    motivo: "" 
  });
  
  const [enviado, setEnviado] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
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
          email: form.email,
          especialidad: form.especialidad,
          fecha: form.fecha,
          hora: form.hora,
          motivo: form.motivo
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Error al agendar la cita');
      }

      setEnviado(true);
      setForm({ nombre: "", email: "", especialidad: "", fecha: "", hora: "", motivo: "" });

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
              type="email"
              name="email"
              placeholder="Correo electrónico"
              value={form.email}
              onChange={handleChange}
              required
              className="Input-primary"
            />
            <select
              name="especialidad"
              value={form.especialidad}
              onChange={handleChange}
              required
              className="Input-primary"
            >
              {ESPECIALIDADES.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <li>
              <input
                type="date"
                name="fecha"
                value={form.fecha}
                onChange={handleChange}
                required
                className="text-black"
              />
              <input
                type="time"
                name="hora"
                value={form.hora}
                onChange={handleChange}
                required
                className="Input-primary"
                step="900" // Intervalos de 15 minutos
              />
            </li>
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