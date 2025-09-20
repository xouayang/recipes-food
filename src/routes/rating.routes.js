import express from "express";
import verifyToken from "../middleware/auth.js";
import ratingController from "../controller/rating.controller.js";
const app = express.Router();
app.post("/:recipe_id",verifyToken,ratingController.create_ratings);
app.get("/",verifyToken,ratingController.getRatings);
export default app;
