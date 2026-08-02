import { Router } from "express";
import {
  crearServicioAdicional,
  editarServicioAdicional,
  eliminarServicioAdicional,
  obtenerServicioAdicionalPorID,
  obtenerServiciosAdicionales,
} from "../controllers/serviciosAdicionalesController.js";

const routerServiciosAdicionales = Router();

routerServiciosAdicionales.get("/", obtenerServiciosAdicionales);
routerServiciosAdicionales.get("/:id", obtenerServicioAdicionalPorID);
routerServiciosAdicionales.post("/", crearServicioAdicional);
routerServiciosAdicionales.put("/:id", editarServicioAdicional);
routerServiciosAdicionales.delete("/:id", eliminarServicioAdicional);

export default routerServiciosAdicionales;
