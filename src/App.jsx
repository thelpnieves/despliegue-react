import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import PerroComponent from "./components/PerroComponent"
import PerfilUsuario from './components/PerfilUsuario'

const Mascota = {
  nombre: 'Oscar',
  edad: 5,
  color: 'Negro',
  raza: 'Pincher'
}

function Perro(props) {
  return (
    <>
      <h3>Mi objeto se llama {props.perro.nombre}</h3>
      <p>Su edad es {props.perro.edad}, de color {props.perro.color}, y es de raza {props.perro.raza}
        estado{props.activo ? 'Disponible' : 'Vendido '}, su precio es de {props.precio}
      </p>
    </>
  )
}



function App() {
  const [count, setCount] = useState(0);
  const [descount, setDescount] = useState(10)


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
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <br></br>
        <button onClick={() => setDescount((descount) => descount - 1)}>
          descount is {descount}
        </button>
        <br></br>

        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      <PerroComponent perro={Mascota} activo={true} precio={40} />
      < PerfilUsuario
        nombre="Nieves Celina"
        apellido="Cruz Gonzalez"
        edad={59}
        pais="Colombia"
        profesion="Licenciada - programadora"
        experiencia={3}
        email="nievesccg@gmail.com"
        telefono="3187928650"
        seguidores={1200}
        descripcion="Freestyle, código y educación."
        activo={true}
      />


    </>
  )
}


export default App
