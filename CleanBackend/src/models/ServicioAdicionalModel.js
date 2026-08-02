import { sequelize } from "../config/database.js";
import { DataTypes } from "sequelize";

const ServiciosAdicionales = sequelize.define(
  "SERVICIOSADICIONALES",
  {
    idAdicional: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    nombreServicio: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    descripcion: {
      type: DataTypes.TEXT,
      defaultValue: null,
    },
    precioExtra: {
      type: DataTypes.FLOAT(10, 2),
      allowNull: false,
    },
    imagenServicio: {
      type: DataTypes.STRING(1000),
      defaultValue: null,
    },
    estado: {
      type: DataTypes.ENUM("ACTIVO", "INACTIVO"),
      defaultValue: "ACTIVO",
    },
  },
  { tableName: "SERVICIOS_ADICIONALES" },
);

export default ServiciosAdicionales;
