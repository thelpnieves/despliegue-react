function PerroComponent(props) {
  return (
    <>
      <h3>Mi mascota se llama {props.nombre}</h3>

      <p>
        Su edad es {props.edad}, 
        de color {props.color}, 
        y es de raza {props.raza}. <br />

        Estado: {props.activo ? 'Disponible' : 'Vendido'} <br />
        Su precio es: {props.precio}
      </p>
    </>
  );
}

export default PerroComponent;





