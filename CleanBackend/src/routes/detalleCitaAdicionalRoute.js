import { Router } from "express";
import {
  crearDetalleCitaAdicional,
  editarDetalleCitaAdicional,
  eliminarDetalleCitaAdicional,
  obtenerDetalleCitaAdicionalPorID,
  obtenerDetalleCitasAdicionales,
} from "../controllers/detalleCitaAdicionalcontroller.js";

const routerDetalleCitasAdicionales = Router();

routerDetalleCitasAdicionales.get("/", obtenerDetalleCitasAdicionales);
routerDetalleCitasAdicionales.get("/:id", obtenerDetalleCitaAdicionalPorID);
routerDetalleCitasAdicionales.post("/", crearDetalleCitaAdicional);
routerDetalleCitasAdicionales.put("/:id", editarDetalleCitaAdicional);
routerDetalleCitasAdicionales.delete("/:id", eliminarDetalleCitaAdicional);

export default routerDetalleCitasAdicionales;
