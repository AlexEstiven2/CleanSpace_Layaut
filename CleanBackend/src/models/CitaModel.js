import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

const Citas = sequelize.define(
  "CITAS",
  {
    idCita: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    idUsuarioRef: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    idPaqueteRef: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    idDireccionRef: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    fechaServicio: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    horaServicio: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    totalPago: {
      type: DataTypes.FLOAT(10, 2),
      allowNull: false,
    },
    estadoCita: {
      type: DataTypes.ENUM("PENDIENTE", "EN PROGRESO", "CONFIRMADA"),
      defaultValue: "PENDIENTE",
    },
    notasAdicionales: {
      type: DataTypes.TEXT,
    },
    fechaCreacion: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
      allowNull: false,
    },
  },
  { tableName: "CITAS" },
);

export default Citas;
