import { Router } from "express";
import {
  editarUsuario,
  obtenerUsuarioPorID,
  obtenerUsuarios,
  crearUsuario,
  eliminarUsuario,
} from "../controllers/usuarioController.js";

const routerUsuarios = Router();

routerUsuarios.get("/", obtenerUsuarios);
routerUsuarios.get("/:id", obtenerUsuarioPorID);
routerUsuarios.post("/", crearUsuario);
routerUsuarios.put("/:id", editarUsuario);
routerUsuarios.delete("/:id", eliminarUsuario);

export default routerUsuarios;
