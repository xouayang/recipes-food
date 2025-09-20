import express from "express";
import upload from "../middleware/upload.js";
import recipesController from "../controller/recipes.controller.js";
import verifyToken from "../middleware/auth.js";
const app = express.Router();
app.post(
  "/",
  verifyToken,
  upload.single("image_url"),
  recipesController.create_recipes
);
app.get("/", verifyToken, recipesController.getRecipes);
app.get("/users", verifyToken, recipesController.getRecipesByPayload);
app.delete("/info/:id", verifyToken, recipesController.remove_recipes);
export default app;
