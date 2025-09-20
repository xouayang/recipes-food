import { Recipe, User } from "../model/index.model.js";
import ratingSchema from "../model/ratings.model.js";
import { ratingValidate } from "../validator/userValidate.js";

const create_ratings = async (req, res) => {
  try {
    const user_id = req.payload.ID;
    const { recipe_id } = req.params;
    const { rating } = req.body;
    const { error } = ratingValidate.validate(
      { user_id, recipe_id, rating },
      { abortEarly: false }
    );
    if (error) {
      const msg = error.details.map((err) => err.message);
      return res.status(400).json({ message: msg });
    }
    const response = await ratingSchema.create({ user_id, recipe_id, rating });
    return res.status(201).json(response);
  } catch (error) {
    return res
      .status(500)
      .json({ message: error.message || "Internal Server Error" });
  }
};
const getRatings = async (req, res) => {
  try {
    const response_ratings = await ratingSchema.findAll({
      include: [
        {
          model: User,
          attributes: ["username", "profile_picture"],
        },
        {
          model: Recipe,
          attributes: ["title", "image_url"],
        },
      ],
    });
    if (response_ratings.length > 0) {
      return res.status(200).json(response_ratings);
    } else {
      return res.status(404).json({ message: "Not found rating.." });
    }
  } catch (error) {
    return res
      .status(500)
      .json({ message: error.message || "Internal Server Error" });
  }
};

export default { create_ratings, getRatings };
