import { Router } from "express";
import {
  crearDireccion,
  editarDireccion,
  eliminarDireccion,
  obtenerDirecciones,
  obtenerDireccionPorID,
} from "../controllers/direccionController.js";

const routerDireccion = Router();

routerDireccion.get("/", obtenerDirecciones);
routerDireccion.get("/:id", obtenerDireccionPorID);
routerDireccion.post("/", crearDireccion);
routerDireccion.put("/:id", editarDireccion);
routerDireccion.delete("/:id", eliminarDireccion);

export default routerDireccion;
