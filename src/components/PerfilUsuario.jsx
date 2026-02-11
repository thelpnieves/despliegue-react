
function Perfil(props) {
  const { ingreso} = props;
   const { nombre,
    apellido,
    edad,
    pais,
    profesion,
    experiencia,
    email,
    telefono,
    seguidores,
    descripcion,
    activo } = props;
    const { usuario, clave } = ingreso;

  return (
    <div id="items">
      <h2>Perfil del Usuario</h2>
      
      <p>Usuario: {usuario}</p>
      <p>Clave: {clave}</p>
      
      <p>Nombre: {nombre}</p>
      <p>Apellido: {apellido}</p>
      <p>Edad: {edad}</p>
      <p>País: {pais}</p>
      <p>Profesión: {profesion}</p>
      <p>Experiencia: {experiencia} años</p>
      <p>Email: {email}</p>
      <p>Teléfono: {telefono}</p>
      <p>Seguidores: {seguidores}</p>
      <p>Descripción: {descripcion}</p>
      <p>Estado: {activo ? "Activo" : "Inactivo"}</p>
    </div>
  );
}

export default Perfil;



