import { DataTypes } from "sequelize";
import db_connect from "../config/db.config";

const recipe_tagSchema = db_connect.define(
  "recipe_tags",
  {
    recipe_id: {
      type: DataTypes.UUID,
      unique: true,
      allowNull: false,
    },
    tag_id: {
      type: DataTypes.UUID,
      unique: true,
      allowNull: false,
    },
  },
  { timestamps: true }
);
export default recipe_tagSchema;
