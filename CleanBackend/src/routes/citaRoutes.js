import { Router } from "express";
import {
  obtenerCitas,
  obtenerCitasPorID,
  crearCita,
  editarCita,
  eliminarCita,
} from "../controllers/citaController.js";

const routerCitas = Router();

routerCitas.get("/", obtenerCitas);
routerCitas.get("/:id", obtenerCitasPorID);
routerCitas.post("/", crearCita);
routerCitas.put("/:id", editarCita);
routerCitas.delete("/:id", eliminarCita);

export default routerCitas;
