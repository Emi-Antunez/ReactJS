// src/components/Tabla.jsx
export default function Tabla({ datos }) {
  return (
    <table className="border-collapse border border-gray-500 m-4 w-1/2">
      <thead>
        <tr>
          <th className="border border-gray-500 px-2">Texto</th>
          <th className="border border-gray-500 px-2">Número</th>
        </tr>
      </thead>
      <tbody>
        {datos.map((item, index) => (
          <tr key={index}>
            <td className="border border-gray-500 px-2">{item.texto}</td>
            <td className="border border-gray-500 px-2">{item.numero}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
