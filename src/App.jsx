import "./App.css";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Formulario from "./components/Formulario";
import Tabla from "./components/Tabla";

function App() {
  const [datos, setDatos] = useState([]);

  const agregarDato = (nuevoDato) => {
    setDatos([...datos, nuevoDato]);
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "1rem" }}>
      <Navbar />
      <Formulario onAgregar={agregarDato} />
      <Tabla datos={datos} />
    </div>
  );
}

export default App;
