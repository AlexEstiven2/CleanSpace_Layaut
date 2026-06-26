// Importaciones Principales
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { sequelize, ConectarDB } from "./config/database.js"; 
import "./models/Asociaciones.js";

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
app.use(cors());
app.use(express.json());

// Rutas base
app.get('/', (req, res) => { 
    res.send('CleanSpace API operando correctamente');
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});