import Citas from "../models/CitaModel.js";

//Funcion para validar si una cita existe antes de modificar o eliminar
const existeCita = async (id) => {
  const cita = await Citas.findOne({
    where: {
      idCita: id,
    },
    attributes: ["idCita"],
  });
  return cita;
};

// 1. OBTENER TODAS LAS CITAS
export const obtenerCitas = async (req, res) => {
  try {
    const citas = await Citas.findAll();
    res.status(200).json(citas);
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error al obtener las citas.", error: error.message });
  }
};

// 2. OBTENER CITA POR ID
export const obtenerCitasPorID = async (req, res) => {
  const { id } = req.params;
  try {
    const cita = await Citas.findOne({ where: { idCita: id } });
    res.status(200).json(cita);
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error al obtener la cita.", error: error.message });
  }
};

// 3. CREAR CITA
export const crearCita = async (req, res) => {
  const datosCita = req.body;
  try {
    const cita = await Citas.create(datosCita);
    res.status(201).json({ mensaje: "Cita creada correctamente." });
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error al crear la cita.", error: error.message });
  }
};

// 4. EDITAR CITA
export const editarCita = async (req, res) => {
  const { id } = req.params;
  const datosCita = req.body;
  try {
    const cita = await existeCita(id);
    console.log(cita);
    if (!cita) return res.status(404).json({ mensaje: "Cita no encontrada." });

    await Citas.update(datosCita, { where: { idCita: id } });
    res.status(200).json({ mensaje: "Cita editada correctamente." });
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error al editar la cita.", error: error.message });
  }
};

// 5. ELIMINAR CITA
export const eliminarCita = async (req, res) => {
  const { id } = req.params;
  try {
    const cita = await existeCita(id);
    if (!cita) return res.status(404).json({ mensaje: "Cita no encontrada." });

    await Citas.destroy({ where: { idCita: id } });
    res.status(204).json({ mensaje: "Cita eliminada correctamente." });
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error al eliminar la cita.", error: error.message });
  }
};
