import express from "express";
import cors from "cors"
import dotenv from "dotenv"
import helmet from "helmet";
db_connect
dotenv.config();
import db_connect from "./src/config/db.config.js";
import routes from "./src/routes/routes.js";
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded());
app.use(routes)
app.use(helmet());
const PORT = process.env.SERVER_PORT;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
}) 