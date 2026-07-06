import Usuario from "./UsuarioModel.js";
import Cita from "./CitaModel.js";
import Direccion from "./DireccionModel.js";
import Paquete from "./PaqueteModel.js";
import Rol from "./RolModel.js";
import ServicioAdicional from "./ServicioAdicionalModel.js";
import DetalleCitaAdicionales from "./DetalleCitaAdicionalesmodel.js";

//relaciones entre modelos
Cita.belongsTo(Usuario, {
  foreignKey: "idUsuarioRef",
  targetKey: "idUsuario",
  as: "usuarios",
});

Usuario.hasMany(Cita, {
  foreignKey: "idUsuarioRef",
  sourceKey: "idUsuario",
  as: "citas",
});

Cita.belongsTo(Paquete, {
  foreignKey: "idPaqueteRef",
  targetKey: "idPaquete",
  as: "paquetes",
});

Paquete.hasMany(Cita, {
  foreignKey: "idPaqueteRef",
  sourceKey: "idPaquete",
  as: "citas",
});

Cita.belongsTo(Direccion, {
  foreignKey: "idDireccionRef",
  targetKey: "idDireccion",
  as: "direcciones",
});

Direccion.hasMany(Cita, {
  foreignKey: "idDireccionRef",
  sourceKey: "idDireccion",
  as: "citas",
});

DetalleCitaAdicionales.belongsTo(Cita, {
  foreignKey: "idCitRef",
  targetKey: "idCita",
  as: "citas",
});

Cita.hasOne(DetalleCitaAdicionales, {
  foreignKey: "idCitaRef",
  sourceKey: "idCita",
  as: "detalles",
});

DetalleCitaAdicionales.belongsTo(ServicioAdicional, {
  foreignKey: "idAdicionalRef",
  targetKey: "idAdicional",
  as: "servicios",
});

ServicioAdicional.hasMany(DetalleCitaAdicionales, {
  foreignKey: "idAdicionalRef",
  sourceKey: "idAdicional",
  as: "detalles",
});

Direccion.belongsTo(Usuario, {
  foreignKey: "idUsuarioRef",
  targetKey: "idUsuario",
  as: "usuarios",
});

Usuario.hasOne(Direccion, {
  foreignKey: "idUsuarioRef",
  sourceKey: "idUsuario",
  as: "direcciones",
});

Usuario.belongsTo(Rol, {
  foreignKey: "idRolRef",
  targetKey: "idRol",
  as: "roles",
});

Rol.hasMany(Usuario, {
  foreignKey: "idRolRef",
  sourceKey: "idRol",
  as: "usuarios",
});
