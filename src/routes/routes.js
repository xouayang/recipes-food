import express from "express";
import userRoute from "./users.routes.js";
import recipesRoute from "./recipes.routes.js";
import favoriteRoute from "./favorite.routes.js";
import commentRoute from "./comment.routes.js";
import followRoute from "./follows.routes.js"
import ratingRoute from "./rating.routes.js"
const routes = express.Router();

routes.use("/api/v1/users", userRoute);
routes.use("/api/v1/recipes", recipesRoute);
routes.use("/api/v1/favorite", favoriteRoute);
routes.use("/api/v1/comments", commentRoute);
routes.use("/api/v1/follows", followRoute);
routes.use("/api/v1/rating", ratingRoute);
export default routes;
