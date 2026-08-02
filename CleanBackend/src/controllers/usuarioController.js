import Usuarios from "../models/UsuarioModel.js";
import bcrypt from "bcryptjs";

//Funcion para validar si un usuario existe antes de modificar o eliminar
const existeUsuario = async (id) => {
  const usuario = await Usuarios.findOne({
    where: {
      idUsuario: id,
    },
    attributes: ["idUsuario"],
  });

  return usuario;
};

// 1. OBTENER TODOS LOS USUARIOS
export const obtenerUsuarios = async (req, res) => {
  try {
    const usuarios = await Usuarios.findAll({
      attributes: { exclude: ["password"] },
    });
    res.status(200).json(usuarios);
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error al obtener usuarios.", error: error.message });
  }
};
// 2. OBTENER USUARIO POR ID
export const obtenerUsuarioPorID = async (req, res) => {
  const { id } = req.params;
  try {
    const usuario = await Usuarios.findOne({
      where: {
        idUsuario: id,
      },
      attributes: { exclude: ["password"] },
    });
    res.status(200).json(usuario);
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error al obtener usuario.", error: error.message });
  }
};
// 3. CREAR USUARIO
export const crearUsuario = async (req, res) => {
  const datosUsuario = req.body;
  try {
    const usuario = await Usuarios.create(datosUsuario);
    res.status(201).json({ mensaje: "Usuario creado correctamente." });
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error al crear el usuario.", error: error.message });
  }
};

// 4. EDITAR USUARIO
export const editarUsuario = async (req, res) => {
  const { id } = req.params;
  const datosUsuario = req.body;
  try {
    const usuario = await existeUsuario(id);
    if (!usuario)
      return res.status(404).json({ mensaje: "Usuario no encontrado." });

    if (datosUsuario.password) {
      const salt = await bcrypt.genSalt(10);
      datosUsuario.password = await bcrypt.hash(datosUsuario.password, salt);
    }

    await Usuarios.update(datosUsuario, { where: { idUsuario: id } });
    res.status(200).json({ mensaje: "Usuario Actualizado Correctamente." });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al actualizar el usuario.",
      error: error.message,
    });
  }
};

// 5. ELIMINAR USUARIO
export const eliminarUsuario = async (req, res) => {
  const { id } = req.params;
  try {
    const usuario = await existeUsuario(id);
    if (!usuario)
      return res.status(404).json({ mensaje: "Usuario no encontrado." });

    await Usuarios.destroy({
      where: {
        idUsuario: id,
      },
    });
    console.log(usuario);
    res.status(204).json({ mensaje: "Usuario eliminado correctamente." });
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "error al eliminar el usuario.", error: error.message });
  }
};
