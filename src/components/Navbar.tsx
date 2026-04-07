"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">

        {/* LOGO NEGRO SIEMPRE */}
        <Link href="/">
          <Image
            src="/logo.png"
            alt="DiCarmo"
            width={120}
            height={40}
            style={{ width: "auto", height: "40px" }}
            priority
          />
        </Link>

        {/* MENU DESKTOP */}
        <div className="hidden md:flex gap-6 items-center text-gray-800 font-semibold">
          <a href="#" className="hover:text-red-600 transition">Inicio</a>
          <a href="#servicios" className="hover:text-red-600 transition">Servicios</a>
          <a href="#contacto" className="hover:text-red-600 transition">Contacto</a>

          <a
            href="#contacto"
            className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700 transition shadow"
          >
            Cotizar
          </a>
        </div>

        {/* BOTÓN MOBILE */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-black"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* MENU MOBILE */}
      {open && (
        <div className="md:hidden bg-white px-6 pb-6 space-y-4 shadow">
          <a href="#" className="block text-gray-800">Inicio</a>
          <a href="#servicios" className="block text-gray-800">Servicios</a>
          <a href="#contacto" className="block text-gray-800">Contacto</a>

          <a
            href="#contacto"
            className="block bg-red-600 text-white text-center py-2 rounded-lg"
          >
            Cotizar
          </a>
        </div>
      )}
    </header>
  );
}