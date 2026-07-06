import { sequelize } from "../config/database.js";
import { DataTypes } from "sequelize";

const DetalleCitaAdicionales = sequelize.define(
  "DETALLECITAADICIONALES",
  {
    idDetalle: {
      type: DataTypes.INTEGER,
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
    },
    idCitaRef: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    idAdicionalRef: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    cantidad: {
      type: DataTypes.INTEGER,
      defaultValue: 1,
    },
    precioMomento: {
      type: DataTypes.FLOAT(10, 2),
      allowNull: false,
    },
  },
  {
    tableName: "DETALLE_CITA_ADICIONALES",
  },
);

export default DetalleCitaAdicionales;
