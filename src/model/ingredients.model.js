import { DataTypes } from "sequelize";
import db_connect from "../config/db.config.js";

const ingredientScheme = db_connect.define(
  "ingredients",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      allowNull: false,
      primaryKey: true,
      unique: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      
    },
    unit: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    
  },
  { timestamps: true }
);
export default ingredientScheme;
