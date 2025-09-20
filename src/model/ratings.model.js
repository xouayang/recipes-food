import { DataTypes } from "sequelize";
import db_connect from "../config/db.config.js";

const ratingSchema = db_connect.define(
  "ratings",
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
    rating: {
      type: DataTypes.INTEGER,
      validate: {
        min: {
          args: [1],
          msg: "Rating must be least 1",
        },
        max: {
          args: [5],
          msg: "Rating can not be more than 5",
        },
      },
    },
  },
  { timestamps: true }
);
export default ratingSchema;
