"use client";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-powerblue-dark text-white py-8">
      <div className="container px-4 mx-auto flex flex-col items-center gap-4">
        <Image
          src="/herobg.png"
          alt="Powervet Logo"
          width={120}
          height={40}
          className="mb-2"
        />
        <p className="text-center text-sm">
          © {new Date().getFullYear()} Fundación Powervet — Todos los derechos reservados.
        </p>
        <p className="text-center text-xs opacity-80">
          Contacto: contacto@powervet.com | +56 9 1234 5678
        </p>
      </div>
    </footer>
  );
}