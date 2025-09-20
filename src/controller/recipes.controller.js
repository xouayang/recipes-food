import { uploadBufferToCloudinary } from "../helper/cloudinaryUpload.js";
import {
  Ingredients,
  User
} from "../model/index.model.js";
import ingredientScheme from "../model/ingredients.model.js";
import recipe_ingredients from "../model/recipe_ingredients.model.js";
import recipesScheme from "../model/recipes.model.js";
import { recipesSchemeValidate } from "../validator/userValidate.js";
import { v2 as cloudinary } from "cloudinary";

const create_recipes = async (req, res) => {
  try {
    const payload = req.payload;
    let ingredients = req.body.ingredients;
    const { title, description, instructions, prep_time, cook_time, servings } =
      req.body;
    const { error } = recipesSchemeValidate.validate(
      {
        title,
        description,
        instructions,
        prep_time,
        cook_time,
        servings,
      },
      { abortEarly: false }
    );
    if (error) {
      const msg = error.details.map((err) => err.message);
      return res.status(400).json({ message: msg });
    }
    let image = null;
    const user_id = payload.ID;
    if (req.file) {
      const uploadResult = await uploadBufferToCloudinary(req.file.buffer, {
        folder: "recips/recips-image",
        resource_type: "image",
      });
      image = uploadResult.secure_url;
    }
    const recipes_info = await recipesScheme.create({
      user_id: user_id,
      title,
      description,
      instructions,
      prep_time,
      cook_time,
      servings,
      image_url: image,
    });
    if (typeof ingredients === "string") {
      ingredients = JSON.parse(ingredients);
    }
    for (const ing of ingredients) {
      // console.log(ing)
      const [ingredients_id] = await ingredientScheme.findOrCreate({
        where: { name: ing.name },
        defaults: { unit: ing.unit },
      });
      await recipe_ingredients.create({
        recipe_id: recipes_info.id,
        ingredient_id: ingredients_id.dataValues.id,
        quantity: ing.quantity,
      });
    }
    return res.status(201).json(recipes_info);
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ message: error.message || "Internal Server Error" });
  }
};
const getRecipes = async (req, res) => {
  try {
    const response = await recipesScheme.findAll({
      include: [
        {
          model: Ingredients,
          attributes: ["name", "unit", "createdAt"],
          through: { attributes: ["quantity"] },
        },
      ],
      order: [["createdAt", "DESC"]],
    });
    if (response.length > 0) {
      return res.status(200).json(response);
    } else {
      return res.status(404).json("NOT FOUND DATA");
    }
  } catch (error) {
    return res
      .status(500)
      .json({ message: error.message || "Internal Server Error" });
  }
};
const getRecipesByPayload = async (req, res) => {
  try {
    const payload = req.payload;
    const user_id = payload.ID;
    const response = await recipesScheme.findAll({
      include:[
        {
          model:User,
          attributes:["username","profile_picture"]
        }
      ],
      where: { user_id: user_id },
    });
    if (!response) {
      return res.status(404).json({ message: "No recipe found for this user" });
    }
    return res.status(200).json(response);
  } catch (error) {
    return res
      .status(500)
      .json({ message: error.message || "Internal Server Error" });
  }
};
const remove_recipes = async (req, res) => {
  try {
    const payload = req.payload;
    const user_id = payload.ID;
    const { id } = req.params;
    if (!user_id | !id) {
      return res.status(404).json({ message: "Not found Data" });
    }
    const recipe = await recipesScheme.findOne({ where: { id, user_id } });
    if (!recipe) return res.status(404).json({ message: "Recipe not found" });
    if (recipe.image_url) {
      const segments = recipe.image_url.split("/");
      const filename = segments[segments.length - 1]; // e.g., "abc123.jpg"
      const publicId = `recips/recips-image/${filename.split(".")[0]}`;
      await cloudinary.uploader.destroy(publicId, { resource_type: "image" });
    }
    const remove_data = await recipesScheme.destroy({ where: { id, user_id } });
    if (remove_data) {
      return res.status(200).json({ message: "Remove Success" });
    } else {
      return res.status(404).json({ message: "Not found user" });
    }
  } catch (error) {
    return res
      .status(500)
      .json({ message: error.message || "Internal Server Error" });
  }
};
export default {
  create_recipes,
  getRecipes,
  getRecipesByPayload,
  remove_recipes,
};
