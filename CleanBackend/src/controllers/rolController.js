import Roles from "../models/RolModel.js";

// 1. OBTENER TODOS LOS ROLES
export const obtenerRoles = async (req, res) => {
  try {
    const roles = await Roles.findAll();
    res.status(200).json(roles);
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error al obtener los roles.", error: error.message });
  }
};

// 2. OBTENER CITA POR ID
export const obtenerRolesPorID = async (req, res) => {
  const { id } = req.params;
  try {
    const rol = await Roles.findOne({
      where: {
        idRol: id,
      },
    });
    res.status(200).json(rol);
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error al obtener el rol.", error: error.message });
  }
};
