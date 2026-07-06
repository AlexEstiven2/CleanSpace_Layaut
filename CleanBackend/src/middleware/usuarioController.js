import Cita from "../models/CitaModel.js";
import Rol from "../models/RolModel.js";
import Usuario from "../models/UsuarioModel.js";

const consultarTodos = async (req, res) => {
  try {
    const usuario = await Usuario.findAll();
    res.status(200).json(usuario);
  } catch (error) {
    res.status(500).json(error);
  }
};

const usuarioById = async (req, res) => {
  try {
    const userById = await Usuario.findOne({
      where: { idUsuario: 1 },
      include: [
        { model: Cita, as: "citas" },
        { model: Rol, as: "roles" },
      ],
    });
    res.status(200).json(userById);
  } catch (error) {
    res.status(500).json(error);
  }
};

export { consultarTodos, usuarioById };
