"use client";
import Image from "next/image";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import SocialButton from "./SocialButtons";

export default function Footer() {
  return (
    <footer className="bg-powerblue-dark text-white">
      <div className="grid grid-cols-3 content-between">
        <div></div>
        <div className="container flex flex-col items-center ">
          <Image
            src="/logo.jpg"
            alt="LEM Logo"
            width={120}
            height={40}
            className="w-30 object-cover m-1 icon-logo"
          />
          <p className="text-center text-sm">
            © {new Date().getFullYear()} Fundación Powervet — Todos los derechos reservados.
          </p>
          <p className="text-center text-xs">
            Contacto: contacto@powervet.com | +56 9 1234 5678
          </p>
        </div>
        <div className="social-container mt-25 ml-75">
          <SocialButton href="#" icon={FaFacebookF} />
          <SocialButton href="#" icon={FaInstagram} />
          <SocialButton href="#" icon={FaWhatsapp} />
        </div>
      </div>
    </footer>
  );
}