function iniciarRegistro() {
  console.log("=== Inicio del sistema ===");
  console.time("ProcesoPrincipal");
  function contarAccesoUsuario(usuario) {
    console.count(`Acceso de usuario ${usuario}`);
  }
  contarAccesoUsuario('Carlos');
  contarAccesoUsuario('Ana');
  contarAccesoUsuario('Carlos');
  console.warn("Capacidad de usuarios alcanzando el límite");
  console.error("Error: No se pudo conectar a la base de datos");
  const usuarios = [
    { nombre: "Carlos", rol: "Admin" },
    { nombre: "Ana", rol: "User " }
  ];
  console.table(usuarios);
  console.timeEnd("ProcesoPrincipal");
  console.log("=== Fin del sistema ===");
}
module.exports = {
  iniciarRegistro,
};