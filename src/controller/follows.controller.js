import Joi from "joi";
import followSchema from "../model/follows.model.js";
import { User } from "../model/index.model.js";
const create_follows = async (req, res) => {
  try {
    const follower_user_id = req.payload.ID;
    const { following_user_id } = req.body;
    const validate_follows = Joi.object({
      follower_user_id: Joi.string().required(),
      following_user_id: Joi.string().required(),
    });
    const { error } = validate_follows.validate(
      { follower_user_id, following_user_id },
      { abortEarly: false }
    );
    if (error) {
      const msg = error.details.map((err) => err.message);
      return res.status(400).json({ message: msg });
    }
    if (follower_user_id === following_user_id) {
      return res.status(400).json({ message: "You cannot follow yourself." });
    }
    const follows = await followSchema.create({
      follower_user_id,
      following_user_id,
    });
    if (follows) {
      return res.status(200).json(follows);
    } else {
      return res.status(404).json({ message: "Not found follower" });
    }
  } catch (error) {
    return res
      .status(500)
      .json({ message: error.message || "Internal Server Error" });
  }
};
const getFollows = async (req, res) => {
  try {
    const follower_user_id = req.payload.ID;
    const response = await followSchema.findAll({
      include: [
        {
          model: User,
          as: "followers",
          attributes: ["id", "username", "profile_picture"],
        },
      ],
      where: { follower_user_id },
    });
    if (response.length > 0) {
      return res.status(200).json(response);
    } else {
      return res.status(404).json({ message: "Not found " });
    }
  } catch (error) {
    return res
      .status(500)
      .json({ message: error.message || "Internal Server Error" });
  }
};
const getFollowing = async (req, res) => {
  try {
    const follower_user_id = req.payload.ID;
    const response = await followSchema.findAll({
      include: [
        {
          model: User,
          as: "following",
          attributes: ["id", "username", "profile_picture"],
        },
      ],
      where: { follower_user_id },
    });
    if (response.length > 0) {
      return res.status(200).json(response);
    } else {
      return res.status(404).json({ message: "Not found " });
    }
  } catch (error) {
    return res
      .status(500)
      .json({ message: error.message || "Internal Server Error" });
  }
};
export const unfollowUser = async (req, res) => {
  try {
    const follower_user_id = req.payload.ID; // logged-in user
    const { following_user_id } = req.params; // the user I want to unfollow
    const deleted = await followSchema.destroy({
      where: {
        follower_user_id,
        following_user_id,
      },
    });
    if (!deleted) {
      return res
        .status(404)
        .json({ message: "You are not following this user" });
    }
    return res.status(200).json({ message: "Unfollowed successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export default { create_follows, getFollows, getFollowing, unfollowUser };
