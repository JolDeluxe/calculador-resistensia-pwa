import React, { useState, useMemo } from "react";

const colores = {
  negro: { valor: 0, mult: 1, color: "#000000" },
  marron: { valor: 1, mult: 10, color: "#5C4033", tol: "±1%" },
  rojo: { valor: 2, mult: 100, color: "#FF0000", tol: "±2%" },
  naranja: { valor: 3, mult: 1000, color: "#FF8000" },
  amarillo: { valor: 4, mult: 10000, color: "#FFFF00" },
  verde: { valor: 5, mult: 100000, color: "#00FF00", tol: "±0.5%" },
  azul: { valor: 6, mult: 1000000, color: "#0000FF", tol: "±0.25%" },
  violeta: { valor: 7, mult: 10000000, color: "#8000FF", tol: "±0.1%" },
  gris: { valor: 8, mult: 100000000, color: "#BEBEBE", tol: "±0.05%" },
  blanco: { valor: 9, mult: 1000000000, color: "#FFFFFF" },
  dorado: { mult: 0.1, color: "#FFD700", tol: "±5%" },
  plateado: { mult: 0.01, color: "#C0C0C0", tol: "±10%" },
};

export default function CalculadoraResistencias() {
  const [banda1, setBanda1] = useState("rojo");
  const [banda2, setBanda2] = useState("violeta");
  const [banda3, setBanda3] = useState("marron");
  const [tolerancia, setTolerancia] = useState("dorado");

  const resultado = useMemo(() => {
    const val =
      (colores[banda1].valor * 10 + colores[banda2].valor) *
      colores[banda3].mult;
    return val;
  }, [banda1, banda2, banda3]);

  const toleranciaTxt = colores[tolerancia].tol || "±20%";

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-gray-100 px-4 py-8 font-sans sm:py-12">
      <h1 className="text-2xl sm:text-3xl font-bold mb-8 text-gray-800 uppercase text-center">
        Calculadora de Resistencias
      </h1>

      {/* SVG dinámico */}
      <div className="w-full flex justify-center overflow-x-auto mb-6">
        <ResistorSVG
          color1={colores[banda1].color}
          color2={colores[banda2].color}
          color3={colores[banda3].color}
          colorTol={colores[tolerancia].color}
        />
      </div>

      {/* Resultado y tabla */}
      <div className="bg-white shadow-lg p-4 sm:p-6 rounded-lg w-full max-w-lg mt-4 text-center">
        <p className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 break-words">
          {resultado.toLocaleString()} Ω {toleranciaTxt}
        </p>

        <h2 className="text-base sm:text-lg font-bold mb-3 text-gray-800">
          Gráfico del color de las resistencias
        </h2>

        {/* Tabla responsive */}
        <div className="overflow-x-auto rounded-lg">
          <table className="min-w-full text-xs sm:text-sm text-center border-collapse">
            <thead>
              <tr className="bg-gray-900 text-white">
                <th className="px-1 sm:px-2 py-1 border border-gray-700">Color</th>
                <th className="px-1 sm:px-2 py-1 border border-gray-700">1ª</th>
                <th className="px-1 sm:px-2 py-1 border border-gray-700">2ª</th>
                <th className="px-1 sm:px-2 py-1 border border-gray-700">3ª</th>
                <th className="px-1 sm:px-2 py-1 border border-gray-700">
                  Mult.
                </th>
                <th className="px-1 sm:px-2 py-1 border border-gray-700">Tol.</th>
              </tr>
            </thead>
            <tbody>
              {[
                {
                  nombre: "Negro",
                  color: "#000000",
                  b1: 0,
                  b2: 0,
                  b3: 0,
                  mult: "1Ω",
                  tol: "",
                },
                {
                  nombre: "Marrón",
                  color: "#5C4033",
                  b1: 1,
                  b2: 1,
                  b3: 1,
                  mult: "10Ω",
                  tol: "±1% (F)",
                },
                {
                  nombre: "Rojo",
                  color: "#FF0000",
                  b1: 2,
                  b2: 2,
                  b3: 2,
                  mult: "100Ω",
                  tol: "±2% (G)",
                },
                {
                  nombre: "Naranja",
                  color: "#FF8000",
                  b1: 3,
                  b2: 3,
                  b3: 3,
                  mult: "1KΩ",
                  tol: "",
                },
                {
                  nombre: "Amarillo",
                  color: "#FFFF00",
                  b1: 4,
                  b2: 4,
                  b3: 4,
                  mult: "10KΩ",
                  tol: "",
                },
                {
                  nombre: "Verde",
                  color: "#00FF00",
                  b1: 5,
                  b2: 5,
                  b3: 5,
                  mult: "100KΩ",
                  tol: "±0.5% (D)",
                },
                {
                  nombre: "Azul",
                  color: "#0000FF",
                  b1: 6,
                  b2: 6,
                  b3: 6,
                  mult: "1MΩ",
                  tol: "±0.25% (C)",
                },
                {
                  nombre: "Violeta",
                  color: "#8000FF",
                  b1: 7,
                  b2: 7,
                  b3: 7,
                  mult: "10MΩ",
                  tol: "±0.10% (B)",
                },
                {
                  nombre: "Gris",
                  color: "#BEBEBE",
                  b1: 8,
                  b2: 8,
                  b3: 8,
                  mult: "",
                  tol: "±0.05%",
                },
                {
                  nombre: "Blanco",
                  color: "#FFFFFF",
                  b1: 9,
                  b2: 9,
                  b3: 9,
                  mult: "",
                  tol: "",
                },
                {
                  nombre: "Dorado",
                  color: "#FFD700",
                  b1: "",
                  b2: "",
                  b3: "",
                  mult: "0.1Ω",
                  tol: "±5% (J)",
                },
                {
                  nombre: "Plateado",
                  color: "#C0C0C0",
                  b1: "",
                  b2: "",
                  b3: "",
                  mult: "0.01Ω",
                  tol: "±10% (K)",
                },
              ].map((fila, i) => (
                <tr
                  key={i}
                  style={{ backgroundColor: fila.color }}
                  className="transition hover:brightness-105"
                >
                  <td
                    className={`px-2 py-1 font-bold border border-gray-200 ${
                      fila.color === "#000000" || fila.color === "#0000FF"
                        ? "text-white"
                        : "text-gray-900"
                    }`}
                  >
                    {fila.nombre}
                  </td>
                  <td className="border border-gray-200">{fila.b1}</td>
                  <td className="border border-gray-200">{fila.b2}</td>
                  <td className="border border-gray-200">{fila.b3}</td>
                  <td className="border border-gray-200">{fila.mult}</td>
                  <td className="border border-gray-200">{fila.tol}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Selectores responsivos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8 w-full max-w-lg">
        <Selector label="1ª Banda" value={banda1} onChange={setBanda1} />
        <Selector label="2ª Banda" value={banda2} onChange={setBanda2} />
        <Selector label="Multiplicador" value={banda3} onChange={setBanda3} />
        <Selector
          label="Tolerancia"
          value={tolerancia}
          onChange={setTolerancia}
        />
      </div>
    </div>
  );
}

// Selector genérico con valor visible
function Selector({ label, value, onChange }) {
  return (
    <div className="flex flex-col items-center w-full">
      <label className="text-xs sm:text-sm font-semibold text-gray-700 mb-1 text-center">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="p-2 border rounded-md w-full bg-gray-50 shadow-sm text-xs sm:text-sm focus:ring-2 focus:ring-indigo-400"
      >
        {Object.entries(colores).map(([nombre, info]) => (
          <option key={nombre} value={nombre}>
            {nombre.charAt(0).toUpperCase() + nombre.slice(1)}{" "}
            {info.valor !== undefined ? `(${info.valor})` : ""}
            {info.tol ? ` • ${info.tol}` : ""}
          </option>
        ))}
      </select>
    </div>
  );
}

// SVG de la resistencia dinámica
function ResistorSVG({ color1, color2, color3, colorTol }) {
  return (
    <svg
      width="260"
      height="90"
      viewBox="0 0 300 100"
      className="mb-2 sm:mb-4 flex-shrink-0"
    >
      <rect x="0" y="45" width="50" height="10" fill="#b3b3b3" />
      <rect
        x="50"
        y="30"
        width="200"
        height="40"
        rx="20"
        ry="20"
        fill="#d9d9d9"
      />
      <rect x="80" y="30" width="10" height="40" fill={color1} />
      <rect x="110" y="30" width="10" height="40" fill={color2} />
      <rect x="140" y="30" width="10" height="40" fill={color3} />
      <rect x="200" y="30" width="10" height="40" fill={colorTol} />
      <rect x="250" y="45" width="50" height="10" fill="#b3b3b3" />
    </svg>
  );
}
