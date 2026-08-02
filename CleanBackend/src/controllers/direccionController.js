import Direcciones from "../models/DireccionModel.js";

//Funcion para validar si una direccion existe antes de modificar o eliminar
const existeDireccion = async (id) => {
  const direccion = await Direcciones.findOne({
    where: { idDireccion: id },
    attributes: ["idDireccion"],
  });
  return direccion;
};

// 1. OBTENER TODAS LAS DIRECCIONES
export const obtenerDirecciones = async (req, res) => {
  try {
    const direcciones = await Direcciones.findAll();
    res.status(200).json(direcciones);
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al obtener las direcciones.",
      error: error.message,
    });
  }
};

// 2. OBTENER DIRECCION POR ID
export const obtenerDireccionPorID = async (req, res) => {
  const { id } = req.params;
  try {
    const direccion = await Direcciones.findOne({ where: { idDireccion: id } });
    res.status(200).json(direccion);
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al obtener la direccion.",
      error: error.message,
    });
  }
};

// 3. CREAR DIRECCION
export const crearDireccion = async (req, res) => {
  const datosDireccion = req.body;
  try {
    const direccion = await Direcciones.create(datosDireccion);
    res.status(200).json({ mensaje: "Direccion creada correctamente." });
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error al crear la direccion.", error: error.message });
  }
};

// 4. EDITAR DIRECCION
export const editarDireccion = async (req, res) => {
  const { id } = req.params;
  const datosDireccion = req.body;
  try {
    const direccion = await existeDireccion(id);
    if (!direccion)
      return res.status(404).json({ mensaje: "Direccion no encontrada." });

    await Direcciones.update(datosDireccion, { where: { idDireccion: id } });
    res.status(200).json({ mensaje: "Direccion editada correctamente." });
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error al editar la direccion.", error: error.message });
  }
};

// 5. ELIMINAR PAQUETE
export const eliminarDireccion = async (req, res) => {
  const { id } = req.params;
  try {
    const direccion = await existeDireccion(id);
    if (!direccion)
      return res.status(404).json({ mensaje: "Direccion no encontrada" });

    await Direcciones.destroy({ where: { idDireccion: id } });
    res.status(200).json({ mensaje: "Direccion eliminada correctamente." });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al eliminar la direccion.",
      error: error.message,
    });
  }
};
