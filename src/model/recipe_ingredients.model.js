import { DataTypes } from "sequelize";
import db_connect from "../config/db.config.js";

const recipe_ingredients = db_connect.define(
  "recipe_ingredients",
  {
    recipe_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    ingredient_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    quantity: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
  },
  { timestamps: true }
);
export default recipe_ingredients;
