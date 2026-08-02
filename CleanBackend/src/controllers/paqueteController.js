import Paquetes from "../models/PaqueteModel.js";

//Funcion para validar si un paquete existe antes de modificar o eliminar
const existePaquete = async (id) => {
  const paquete = await Paquetes.findOne({
    where: {
      idPaquete: id,
    },
    attributes: ["idPaquete"],
  });
  return paquete;
};

// 1. OBTENER TODOS LOS PAQUETES
export const obtenerPaquetes = async (req, res) => {
  try {
    const paquetes = await Paquetes.findAll();
    res.status(200).json(paquetes);
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al obtener los paquetes.",
      error: error.message,
    });
  }
};

// 2. OBTENER PAQUETE POR ID
export const obtenerPaquetePorID = async (req, res) => {
  const { id } = req.params;
  try {
    const paquete = await Paquetes.findOne({ where: { idPaquete: id } });
    res.status(200).json(paquete);
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al obtener el paquete.",
      error: error.message,
    });
  }
};

// 3. CREAR PAQUETE
export const crearPaquete = async (req, res) => {
  const datosPaquete = req.body;
  try {
    const paquete = await Paquetes.create(datosPaquete);
    res.status(201).json({ mensaje: "Paquete Creado Correctamente." });
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error al crear el paquete.", error: error.message });
  }
};

// 4. EDITAR PAQUETE
export const editarPaquete = async (req, res) => {
  const { id } = req.params;
  const datosPaquete = req.body;
  try {
    const paquete = await existePaquete(id);
    if (!paquete) return res.status(404).json("Paquete no encontrado.");
    await Paquetes.update(datosPaquete, { where: { idPaquete: id } });
    res.status(200).json({ mensaje: "Paquete editado correctamente." });
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error al crear el paquete.", error: error.message });
  }
};

// 5. ELIMINAR PAQUETE
export const eliminarPaquete = async (req, res) => {
  const { id } = req.params;
  try {
    const paquete = await existePaquete(id);
    if (!paquete)
      return res.status(404).json({ mensaje: "paquete no encontrado" });
    await Paquetes.destroy({ where: { idPaquete: id } });
    res.status(204).json({ mensaje: "Paquete eliminado correctamente." });
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error al eliminar el paquete", error: error.message });
  }
};
