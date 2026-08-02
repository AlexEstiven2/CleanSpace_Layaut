import { Router } from "express";
import routerUsuarios from "../routes/usuarioRoutes.js";
import routerCitas from "../routes/citaRoutes.js";
import routerRol from "../routes/rolRoutes.js";
import routerPaquete from "../routes/paqueteRoutes.js";
import routerDireccion from "../routes/direccionRoutes.js";
import routerServiciosAdicionales from "../routes/serviciosAdicionalesRoutes.js";
import routerDetalleCitasAdicionales from "../routes/DetalleCitaAdicionalRoute.js";

const router = Router();

router.use("/usuarios", routerUsuarios);
router.use("/citas", routerCitas);
router.use("/roles", routerRol);
router.use("/paquetes", routerPaquete);
router.use("/direcciones", routerDireccion);
router.use("/ServiciosAdicionales", routerServiciosAdicionales);
router.use("/Detalles", routerDetalleCitasAdicionales);
export default router;
