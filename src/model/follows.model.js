import { DataTypes } from "sequelize";
import db_connect from "../config/db.config.js";

const followSchema = db_connect.define(
  "follows",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      allowNull: false,
      primaryKey: true,
      unique: true,
    },
    follower_user_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    following_user_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
  },
  { timestamps: true }
);
export default followSchema;
