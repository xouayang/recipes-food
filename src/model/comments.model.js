import { DataTypes } from "sequelize";
import db_connect from "../config/db.config.js";

const commentSchema = db_connect.define(
  "comments",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      allowNull: false,
      primaryKey: true,
      unique: true,
    },
    user_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    recipe_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    content: {
      type:DataTypes.TEXT,
      allowNull:false
    }
  },
  { timestamps: true }
);

export default commentSchema;
