import DetalleCitaAdicionales from "../models/DetalleCitaAdicionalesmodel.js";

//Funcion para validar si un detalle existe antes de modificar o eliminar
const existeDetalle = async (id) => {
  const detalleCitaAdicionales = await DetalleCitaAdicionales.findOne({
    where: {
      idDetalle: id,
    },
    attributes: ["idDetalle"],
  });

  return detalleCitaAdicionales;
};

// 1. OBTENER TODOS LOS DETALLES
export const obtenerDetalleCitasAdicionales = async (req, res) => {
  try {
    const detalleCitaAdicionales = await DetalleCitaAdicionales.findAll();
    res.status(200).json(detalleCitaAdicionales);
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error al obtener detalles.", error: error.message });
  }
};
// 2. OBTENER DETALLE POR ID
export const obtenerDetalleCitaAdicionalPorID = async (req, res) => {
  const { id } = req.params;
  try {
    const detalleCitaAdicionales = await DetalleCitaAdicionales.findOne({
      where: {
        idDetalle: id,
      },
    });
    res.status(200).json(detalleCitaAdicionales);
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error al obtener detalles.", error: error.message });
  }
};
// 3. CREAR DETALLE
export const crearDetalleCitaAdicional = async (req, res) => {
  const datosDetalle = req.body;
  try {
    const detalleCitaAdicionales =
      await DetalleCitaAdicionales.create(datosDetalle);
    res.status(201).json({ mensaje: "Detalle creado correctamente." });
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error al crear el detalle.", error: error.message });
  }
};

// 4. EDITAR DETALLE
export const editarDetalleCitaAdicional = async (req, res) => {
  const { id } = req.params;
  const datosDetalle = req.body;
  try {
    const detalleCitaAdicionales = await existeDetalle(id);
    if (!detalleCitaAdicionales)
      return res.status(404).json({ mensaje: "Detalle no encontrado." });

    await DetalleCitaAdicionales.update(datosDetalle, {
      where: { idDetalle: id },
    });
    res.status(200).json({ mensaje: "Detalle Actualizado Correctamente." });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al actualizar el detalle.",
      error: error.message,
    });
  }
};

// 5. ELIMINAR DETALLE
export const eliminarDetalleCitaAdicional = async (req, res) => {
  const { id } = req.params;
  try {
    const detalleCitaAdicionales = await existeDetalle(id);
    if (!detalleCitaAdicionales)
      return res.status(404).json({ mensaje: "Detalle no encontrado." });

    await DetalleCitaAdicionales.destroy({
      where: {
        idDetalle: id,
      },
    });
    console.log(detalleCitaAdicionales);
    res.status(204).json({ mensaje: "Detalle eliminado correctamente." });
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "error al eliminar el detalle.", error: error.message });
  }
};
