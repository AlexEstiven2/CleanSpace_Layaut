import { sequelize } from "../config/database.js";
import { DataTypes } from "sequelize";

const Paquetes = sequelize.define(
  "PAQUETES",
  {
    idPaquete: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    nombrePaquete: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    descripcion: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    precioBase: {
      type: DataTypes.FLOAT(10, 2),
      allowNull: false,
    },
    duracionEstimada: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    imagenPaquete: {
      type: DataTypes.STRING(1000),
      defaultValue: null,
    },
    estado: {
      type: DataTypes.ENUM("ACTIVO", "INACTIVO"),
      defaultValue: "ACTIVO",
    },
  },
  { tableName: "PAQUETES" },
);

export default Paquetes;
