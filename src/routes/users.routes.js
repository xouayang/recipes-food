import express from "express";
import usersController from "../controller/users.controller.js";
import upload from "../middleware/upload.js";
const app = express.Router();
app.post("/",upload.single("profile_picture"),usersController.signUp);
app.post("/signIn",usersController.signIn);
export default app
