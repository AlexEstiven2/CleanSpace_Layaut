// Importaciones Principales
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { sequelize, ConectarDB } from "./config/database.js";
import router from "./config/routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Inicializar la base de datos y sincronizar modelos
const iniciarApp = async () => {
  await ConectarDB();

  try {
    // Sincroniza las tablas si no existen (sin borrar los datos existentes)
    await sequelize.sync({ force: false });
    console.log("Modelos de CleanSpace sincronizados correctamente.");
  } catch (error) {
    console.error("Error al sincronizar los modelos:", error.message);
  }
};

iniciarApp();

// Middlewares
app.use(
  cors({
    origin: "http://localhost:5173", // el puerto de la app React
    credentials: true,
  }),
);
app.use(express.json());
app.use("/api", router);

// Rutas base
app.get("/", (req, res) => {
  res.send("CleanSpace API operando correctamente");
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
