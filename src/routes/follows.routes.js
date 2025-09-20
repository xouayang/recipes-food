import express from "express";
import verifyToken from "../middleware/auth.js";
import followsController from "../controller/follows.controller.js";
const app = express.Router();
app.post("/",verifyToken,followsController.create_follows);
app.get("/", verifyToken,followsController.getFollows);
app.get("/following", verifyToken,followsController.getFollowing);
app.delete("/unfollows/:following_user_id", verifyToken,followsController.unfollowUser)
// app.delete("/unfollows/:following_user_id", verifyToken,followsController.unfollowUser);
export default app;
