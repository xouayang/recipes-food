import favoriteSchema from "../model/favorites.model.js";

const create_favorite = async (req, res) => {
  try {
    const user_id = req.payload.ID;
    const { recipe_id } = req.params;
    if (!user_id | !recipe_id) {
      return res.status(404).json({ message: "Can not be blank" });
    }
    await favoriteSchema.create({ user_id, recipe_id });
    res.status(201).json({ message: "Recipe added to favorites" });
  } catch (error) {
    return res
      .status(500)
      .json({ message: error.message || "Internal Server Error" });
  }
};
const removeFavorite = async (req, res) => {
  try {
    const user_id = req.payload.ID;
    const { recipe_id } = req.params;

    const count = await favoriteSchema.destroy({
      where: { user_id, recipe_id },
    });

    if (count === 0) {
      return res.status(404).json({ message: "Favorite not found" });
    }
    return res.status(200).json({ message: "Removed from favorites" });
  } catch (error) {
    return res
      .status(500)
      .json({ message: error.message || "Internal Server Error" });
  }
};
const getFavorite = async (req, res) => {
  try {
    const user_id = req.payload.ID;
    const response = await favoriteSchema.findAll({
      where: { user_id: user_id },
    });
    if (response) {
      return res.status(200).json(response);
    } else {
      return res.status(404).json("not found favorite");
    }
  } catch (error) {
    return res
      .status(500)
      .json({ message: error.message || "Internal Server Error" });
  }
};
export default { create_favorite, removeFavorite, getFavorite };
