import db_connect from "../config/db.config.js";
import User from "./users.model.js";
import Recipe from "./recipes.model.js";
import Comment from "./comments.model.js";
import Recipe_ingredients from "./recipe_ingredients.model.js";
import Ingredients from "./ingredients.model.js";
import Follows from "./follows.model.js";
import Rating from "./ratings.model.js";

// --- Assiociation --- Rating
Rating.belongsTo(User, { foreignKey: "user_id" });
Rating.belongsTo(Recipe, { foreignKey: "recipe_id" });
User.hasMany(Rating, { foreignKey: "user_id" });
Recipe.hasMany(Rating, { foreignKey: "recipe_id" });
// --- Assiociation --- Follows
Follows.belongsTo(User, { as: "followers", foreignKey: "follower_user_id" });
Follows.belongsTo(User, { as: "following", foreignKey: "following_user_id" });
User.hasMany(Follows, { as: "followers", foreignKey: "follower_user_id" });
User.hasMany(Follows, { as: "following", foreignKey: "following_user_id" });
// ---- Associations ---- Comment
Comment.belongsTo(User, { foreignKey: "user_id" });
Comment.belongsTo(Recipe, { foreignKey: "recipe_id" });
User.hasMany(Comment, { foreignKey: "user_id" });
Recipe.hasMany(Comment, { foreignKey: "recipe_id" });
// ---- Associations ---- recipes
Recipe.belongsToMany(Ingredients, {
  through: Recipe_ingredients,
  foreignKey: "recipe_id",
  otherKey: "ingredient_id",
});

Ingredients.belongsToMany(Recipe, {
  through: Recipe_ingredients,
  foreignKey: "ingredient_id",
  otherKey: "recipe_id",
});
// user with recipes
Recipe.belongsTo(User, { foreignKey: "user_id" });
User.hasMany(Recipe, { foreignKey: "user_id" });

export { db_connect, User, Recipe, Comment, Ingredients, Recipe_ingredients };
