import { Sequelize } from "sequelize";
import dotenv from "dotenv";
dotenv.config();
const db_connect = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USERNAME,
  process.env.DB_PASSWORD,
  {
    host: process.env.HOST,
    port: process.env.DB_PORT,
    dialect: process.env.DIALECT,
    logging: false,
  }
);
try {
  db_connect.authenticate();
  console.log("DB Connected");
  db_connect.sync();
} catch (error) {
  console.log(error);
}
export default db_connect;
