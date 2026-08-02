import { sequelize } from "../config/database.js";
import { DataTypes } from "sequelize";

const Direcciones = sequelize.define(
  "DIRECCIONES",
  {
    idDireccion: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    idUsuarioRef: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    direccion: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    ciudad: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    indicaciones: {
      type: DataTypes.TEXT,
      defaultValue: null,
    },
  },
  { tableName: "DIRECCIONES" },
);

export default Direcciones;
