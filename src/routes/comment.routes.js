import express from "express";
import verifyToken from "../middleware/auth.js";
import commentController from "../controller/comment.controller.js";
const app = express.Router();
app.post("/:recipe_id",verifyToken,commentController.create_comment);
app.get("/", verifyToken,commentController.getComments);
// app.delete("/remove/:recipe_id", verifyToken,favoritesController.removeFavorite);
export default app;
