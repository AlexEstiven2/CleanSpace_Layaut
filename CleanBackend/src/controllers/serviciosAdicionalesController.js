import ServiciosAdicionales from "../models/ServicioAdicionalModel.js";

//Funcion para validar si un servicio adicional existe antes de modificar o eliminar

const existeServicioAdicional = async (id) => {
  const servicioAdicional = await ServiciosAdicionales.findOne({
    where: { idAdicional: id },
    attributes: ["idAdicional"],
  });
  return servicioAdicional;
};

// 1. OBTENER TODOS LOS SERVICIOS ADICIONALES
export const obtenerServiciosAdicionales = async (req, res) => {
  try {
    const serviciosAdicionales = await ServiciosAdicionales.findAll();
    res.status(200).json(serviciosAdicionales);
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al obtener los servicios adicionales.",
      error: error.message,
    });
  }
};

// 2. OBTENER SERVICIO ADICIONAL POR ID
export const obtenerServicioAdicionalPorID = async (req, res) => {
  const { id } = req.params;
  try {
    const servicioAdicional = await ServiciosAdicionales.findOne({
      where: { idAdicional: id },
    });
    res.status(200).json(servicioAdicional);
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al obtener el servicio adicional.",
      error: error.message,
    });
  }
};

// 3. CREAR SERVICIO ADICIONAL
export const crearServicioAdicional = async (req, res) => {
  const datosServicioAdicional = req.body;
  try {
    const servicioAdicional = await ServiciosAdicionales.create(
      datosServicioAdicional,
    );
    res
      .status(200)
      .json({ mensaje: "Servicio Adicional creado correctamente." });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al crear el Servicio Adicional.",
      error: error.message,
    });
  }
};

// 4. EDITAR SERVICIO ADICIONAL
export const editarServicioAdicional = async (req, res) => {
  const { id } = req.params;
  const datosServicioAdicional = req.body;
  try {
    const servicioAdicional = await existeServicioAdicional(id);
    if (!servicioAdicional)
      return res
        .status(404)
        .json({ mensaje: "Servicio adicional no encontrado." });

    await ServiciosAdicionales.update(datosServicioAdicional, {
      where: { idAdicional: id },
    });
    res
      .status(200)
      .json({ mensaje: "Servicio adicional editado correctamente." });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al editar el servicio adicional.",
      error: error.message,
    });
  }
};

// 5. ELIMINAR SERVICIO ADICIONAL
export const eliminarServicioAdicional = async (req, res) => {
  const { id } = req.params;
  try {
    const servicioAdicional = await existeServicioAdicional(id);
    if (!servicioAdicional)
      return res
        .status(404)
        .json({ mensaje: "Servicio adicional no encontrado" });

    await ServiciosAdicionales.destroy({ where: { idAdicional: id } });
    res
      .status(200)
      .json({ mensaje: "Servicio adicional eliminado correctamente." });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al eliminar el servicio adicional.",
      error: error.message,
    });
  }
};
