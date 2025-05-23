"use client";
import { useState } from "react";

export default function AgendarHora() {
  const [form, setForm] = useState({ nombre: "", email: "", fecha: "", motivo: "" });
  const [enviado, setEnviado] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEnviado(true);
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
              className="text-[#3e3e48] px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              name="email"
              placeholder="Correo electrónico"
              value={form.email}
              onChange={handleChange}
              required
              className="text-[#3e3e48] px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="date"
              name="fecha"
              value={form.fecha}
              onChange={handleChange}
              required
              className="text-[#3e3e48] px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              name="motivo"
              placeholder="Motivo de la consulta"
              value={form.motivo}
              onChange={handleChange}
              required
              className="text-[#3e3e48] px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-800 transition"
            >
              Reservar Hora
            </button>
          </form>
        )}
      </section>
    </div>
  );
}