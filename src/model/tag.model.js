import { DataTypes } from "sequelize";
import db_connect from "../config/db.config";

const tagSchema = db_connect.define(
  "tags",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      allowNull: false,
      primaryKey: true,
      unique: true,
    },
    name: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
  },
  { timestamps: true }
);
export default tagSchema;
