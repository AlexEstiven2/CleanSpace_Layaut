import { Router } from "express";
import {
  crearPaquete,
  editarPaquete,
  eliminarPaquete,
  obtenerPaquetePorID,
  obtenerPaquetes,
} from "../controllers/paqueteController.js";

const routerPaquete = Router();

routerPaquete.get("/", obtenerPaquetes);
routerPaquete.get("/:id", obtenerPaquetePorID);
routerPaquete.post("/", crearPaquete);
routerPaquete.put("/:id", editarPaquete);
routerPaquete.delete("/:id", eliminarPaquete);

export default routerPaquete;
