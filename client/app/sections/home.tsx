import Link from "next/link";
import { FaRegCalendarAlt } from "react-icons/fa";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[80vh] bg-[#f0f3f4] px-4">
      <section className="max-w-2xl text-center mt-20">
        <h1 className="text-4xl font-extrabold text-powerblue-dark mb-3 text-[#0e6d93]">
          Fundación Powervet
        </h1>
        <p className="text-lg text-gray-700 mb-10">
          Somos una fundación dedicada al bienestar y salud de tus mascotas. Funcionamos como clínica veterinaria, ofreciendo atención profesional, amorosa y accesible para toda la comunidad. Nuestro equipo está comprometido con el cuidado integral de los animales, brindando consultas, tratamientos, vacunación y orientación para que tu mascota tenga la mejor calidad de vida.
        </p>
        <Link
          href="/agendarHora"
          className="inline-flex items-center justify-center gap-3 bg-accent bg-[#3980b3] text-xl font-semibold px-8 py-4 rounded-lg shadow hover:bg-powerblue-dark transition-colors"
        >
          <FaRegCalendarAlt className="text-2xl" />
          Agenda tu Hora
        </Link>
      </section>
    </main>
  );
}