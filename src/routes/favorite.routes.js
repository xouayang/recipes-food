import express from "express";
import verifyToken from "../middleware/auth.js";
import favoritesController from "../controller/favorites.controller.js";
const app = express.Router();
app.post("/:recipe_id",verifyToken,favoritesController.create_favorite);
app.get("/", verifyToken,favoritesController.getFavorite);
app.delete("/remove/:recipe_id", verifyToken,favoritesController.removeFavorite);
export default app;
