import { Router } from "express";
import {
  obtenerRoles,
  obtenerRolesPorID,
} from "../controllers/rolController.js";
const routerRol = Router();

routerRol.get("/", obtenerRoles);
routerRol.get("/:id", obtenerRolesPorID);

export default routerRol;
