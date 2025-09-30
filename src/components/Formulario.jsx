// src/components/Formulario.jsx
import { useState } from "react";

export default function Formulario({ onAgregar }) {
  const [texto, setTexto] = useState("");
  const [numero, setNumero] = useState("");

  const manejarSubmit = (e) => {
    e.preventDefault();
    if (!texto || !numero) return;
    onAgregar({ texto, numero });
    setTexto("");
    setNumero("");
  };

  return (
    <form onSubmit={manejarSubmit} className="p-4">
      <input
        type="text"
        placeholder="Ingrese texto"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        className="border p-2 mr-2"
      />
      <input
        type="number"
        placeholder="Ingrese número"
        value={numero}
        onChange={(e) => setNumero(e.target.value)}
        className="border p-2 mr-2"
      />
      <button type="submit" className="bg-green-500 text-white px-4 py-2">
        Agregar
      </button>
    </form>
  );
}
