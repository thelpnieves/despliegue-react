
function Perfil({nombre,apellido,edad,pais,profesion,experiencia,email,telefono,seguidores,descripcion,activo}){
  return (
      <div id= "items">
      <h2>Perfil del Usuario</h2> 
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
