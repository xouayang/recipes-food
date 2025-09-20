import { DataTypes } from "sequelize";
import db_connect from "../config/db.config.js";

const recipesScheme = db_connect.define(
  "recipes",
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
    title: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    instructions : {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    prep_time : {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    cook_time : {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    servings : {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
     image_url : {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    
  },
  { timestamps: true }
);
export default recipesScheme;
