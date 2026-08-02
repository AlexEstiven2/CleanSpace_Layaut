import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

const Roles = sequelize.define(
  "ROLES",
  {
    idRol: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    nombreRol: {
      type: DataTypes.ENUM("USUARIO", "ADMIN", "SUPERADMIN"),
      defaultValue: "USUARIO",
    },
    estadoRol: {
      type: DataTypes.ENUM("ACTIVO", "INACTIVO"),
      defaultValue: "ACTIVO",
    },
  },
  {
    tableName: "ROL",
  },
);

export default Roles;
