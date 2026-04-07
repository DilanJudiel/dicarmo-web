"use client";

import { useState } from "react";

export default function Contacto() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;

    const formData = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    const res = await fetch("/api/contact", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify(formData),
});

    const data = await res.json();

    if (data.success) {
      alert("✅ Cotización enviada");
      form.reset();
    } else {
      alert("❌ Error al enviar");
    }

    setLoading(false);
  };

  return (
    <section id="contacto" className="py-16 px-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-10">
        Solicita una cotización
      </h2>

      <form onSubmit={handleSubmit} className="grid gap-4">
        <input name="name" placeholder="Nombre" required className="border p-3 rounded-lg" />
        <input name="email" type="email" placeholder="Correo" required className="border p-3 rounded-lg" />
        <textarea name="message" placeholder="¿Qué necesitas?" required className="border p-3 rounded-lg" />

        <button disabled={loading} className="bg-red-600 text-white py-3 rounded-lg">
          {loading ? "Enviando..." : "Enviar cotización"}
        </button>
      </form>
    </section>
  );
}