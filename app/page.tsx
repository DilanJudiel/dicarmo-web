"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Navbar from "../src/components/Navbar";
import Contacto from "../src/components/Contacto";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="pt-24 bg-white text-gray-800">

        {/* HERO */}
        <section className="relative h-[90vh] flex items-center justify-center text-center text-white">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('/hero.jpg')" }}
          />
          <div className="absolute inset-0 bg-black/70" />

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="relative z-10 px-6 max-w-4xl"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Uniformes industriales de alto nivel
            </h1>

            <p className="text-lg md:text-xl text-gray-200 mb-8">
              Fabricación personalizada para empresas en todo México
            </p>

            <div className="flex justify-center gap-4 flex-wrap">
              <a href="#contacto" className="bg-red-600 px-6 py-3 rounded-xl">
                Cotizar ahora
              </a>

              <a
                href="https://wa.me/522203717321"
                className="border px-6 py-3 rounded-xl"
              >
                WhatsApp
              </a>
            </div>
          </motion.div>
        </section>

        {/* SOBRE NOSOTROS */}
        <section className="py-16 px-6 max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Sobre Nosotros</h2>
          <p className="text-gray-600 leading-relaxed">
            En DiCarmo fabricamos uniformes industriales como playeras, gorras,
            sudaderas y overoles, adaptándonos a las necesidades de cada empresa.
          </p>
        </section>

        {/* PRODUCTOS */}
        <Productos />

        {/* CATÁLOGO */}
        <section className="py-20 px-6 bg-white">
          <h2 className="text-3xl font-bold text-center mb-12">
            Catálogo de trabajos
          </h2>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              "/trabajo1.jpg",
              "/trabajo2.jpg",
              "/trabajo3.jpg",
              "/trabajo4.jpg",
              "/trabajo5.jpg",
              "/trabajo6.jpg",
            ].map((img, i) => (
              <div key={i} className="overflow-hidden rounded-xl group">
                <Image
                  src={img}
                  alt="trabajo"
                  width={400}
                  height={300}
                  className="w-full h-60 object-cover group-hover:scale-110 transition"
                  style={{ width: "100%", height: "auto" }}
                />
              </div>
            ))}
          </div>
        </section>

        {/* CLIENTES */}
        <section className="py-16 px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Empresas que confían en nosotros
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 max-w-5xl mx-auto">
            {["logo1.png", "logo2.png", "logo3.png", "logo4.png", "logo5.png"].map(
              (logo, i) => (
                <Image
                  key={i}
                  src={`/${logo}`}
                  alt="cliente"
                  width={120}
                  height={60}
                  className="mx-auto grayscale"
                  style={{ width: "100%", height: "auto" }}
                />
              )
            )}
          </div>
        </section>

        {/* SERVICIOS */}
        <section className="bg-gray-100 py-16 px-6">
          <h2 className="text-3xl text-center font-bold mb-12">Servicios</h2>

          <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              "Fabricación personalizada",
              "Toma de tallas en sitio",
              "Entrega organizada",
              "Cobertura nacional",
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow">
                {item}
              </div>
            ))}
          </div>
        </section>

        {/* MAPA */}
        <section className="py-16 px-6">
          <h2 className="text-3xl font-bold text-center mb-10">
            Nuestra Ubicación
          </h2>

          <div className="max-w-5xl mx-auto">
            <iframe
              src="https://www.google.com/maps?q=Olmeca+2+Naucalpan+Mexico&output=embed"
              width="100%"
              height="400"
              className="rounded-xl border"
            />
          </div>
        </section>

        {/* CONTACTO */}
        <section className="py-16 px-6 text-center bg-gray-100">
          <h2 className="text-3xl font-bold mb-6">Contacto</h2>

          <p>📍 Olmeca 2, Naucalpan</p>
          <p>📞 55 5357 2900</p>
          <p>✉️ contacto@dicarmo.mx</p>

          <a
            href="https://wa.me/522203717321"
            className="bg-green-500 text-white px-6 py-3 rounded-xl mt-4 inline-block"
          >
            WhatsApp
          </a>
        </section>

        {/* FORMULARIO */}
        <Contacto />

        {/* FOOTER */}
        <footer className="bg-black text-white py-6 text-center">
          <p>© {new Date().getFullYear()} DiCarmo</p>
          <p className="text-sm text-gray-400">
            Desarrollado por AlvaTechnology
          </p>
        </footer>
      </main>

      {/* BOTÓN WHATSAPP */}
      <a
        href="https://wa.me/522203717321"
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg z-50"
      >
        💬
      </a>
    </>
  );
}

//////////////////////////////////////////////////////
// PRODUCTOS
//////////////////////////////////////////////////////

type Producto = {
  title: string;
  desc: string;
  images: string[];
};

function Productos() {
  const productos: Producto[] = [
    {
      title: "Playeras",
      desc: "Alta durabilidad y diseño industrial.",
      images: ["/playera1.jpg", "/playera2.jpg", "/playera3.jpg"],
    },
    {
      title: "Overoles",
      desc: "Fabricación sobre pedido.",
      images: ["/overol1.jpg", "/overol2.jpg", "/overol3.jpg"],
    },
    {
      title: "Gorras",
      desc: "Variedad de diseños corporativos.",
      images: ["/gorra1.jpg", "/gorra2.jpg", "/gorra3.jpg"],
    },
    {
      title: "Sudaderas",
      desc: "100% algodón personalizable.",
      images: ["/sudadera1.jpg", "/sudadera2.jpg", "/sudadera3.jpg"],
    },
  ];

  return (
    <section className="py-16 px-6">
      <h2 className="text-3xl text-center font-bold mb-12">
        Nuestros Productos
      </h2>

      <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {productos.map((item, i) => (
          <Card key={i} item={item} />
        ))}
      </div>
    </section>
  );
}

function Card({ item }: { item: Producto }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % item.images.length);
    }, 2500);

    return () => clearInterval(interval);
  }, [item.images.length]);

  return (
    <div className="group bg-white p-4 rounded-2xl shadow hover:shadow-xl transition duration-300">
      <div className="relative overflow-hidden rounded-xl">
        <Image
          src={item.images[index]}
          alt={item.title}
          width={300}
          height={200}
          className="w-full object-cover transition duration-500 group-hover:scale-110"
          style={{ width: "100%", height: "auto" }}
        />

        <button
          onClick={() =>
            setIndex(index === 0 ? item.images.length - 1 : index - 1)
          }
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 px-2 rounded-full"
        >
          ‹
        </button>

        <button
          onClick={() => setIndex((index + 1) % item.images.length)}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 px-2 rounded-full"
        >
          ›
        </button>
      </div>

      <h3 className="mt-4 font-bold text-lg">{item.title}</h3>
      <p className="text-sm text-gray-500">{item.desc}</p>

      <a
        href="#contacto"
        className="mt-4 inline-block bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
      >
        Cotizar
      </a>
    </div>
  );
}