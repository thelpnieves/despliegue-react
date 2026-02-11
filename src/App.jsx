import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css'
import PerroComponent from "./components/PerroComponent"
import PerfilUsuario from './components/PerfilUsuario'


function App() {
  const [count, setCount] = useState(0);
  const [descount, setDescount] = useState(0);

  const Mascota = {
    nombre: 'Oscar',
    edad: 5,
    color: 'Negro',
    raza: 'Pincher'
  };

  const datosUsuario = {
    ingreso: { usuario: "admin", clave: "1234" },
    nombre: "Nieves Celina",
    apellido: "Cruz Gonzalez",
    edad: 59,
    pais: "Colombia",
    profesion: "Licenciada - programadora",
    experiencia: 3,
    email: "nievesccg@gmail.com",
    telefono: "3187928650",
    seguidores: 1200,
    descripcion: "Freestyle, código y educación.",
    activo: true

  };


  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>

        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>

      <h1>Vite + React + thelp</h1>
      <h3>Nieves Cruz</h3>

      <div className="card">
        <button onClick={() => setCount(count + 1)}>
          count is {count}
        </button>

        <br />

        <button onClick={() => setDescount(descount - 1)}>
          descount is {descount}
        </button>
        <br />
      </div>

      {/* componente perro */}
      <PerroComponent
        nombre={Mascota.nombre}
        edad={Mascota.edad}
        color={Mascota.color}
        raza={Mascota.raza}
        activo={true}
        precio={500}
      />
      {/*  componente perfil dinámico */}
      <PerfilUsuario {...datosUsuario} />

    </>
  );
}

export default App;