import Joi from "joi";
import commentSchema from "../model/comments.model.js";
import { Comment, User } from "../model/index.model.js";
const create_comment = async (req, res) => {
  try {
    const { content } = req.body;
    const user_id = req.payload.ID;
    const { recipe_id } = req.params;
    const validate_info = Joi.object({
      user_id: Joi.string().required(),
      recipe_id: Joi.string().required(),
      content: Joi.string().required(),
    });
    const { error } = validate_info.validate(
      { content, user_id, recipe_id },
      { abortEarly: false }
    );
    if (error) {
      const msg = error.details.map((err) => err.message);
      return res.status(400).json({ message: msg });
    }
    const response = await commentSchema.create({
      user_id,
      recipe_id,
      content,
    });
    if (response) {
      return res.status(201).json(response);
    } else {
      return res.status(201).json("No comment create");
    }
  } catch (error) {
    return res
      .status(500)
      .json({ message: error.message || "Internal Server Error" });
  }
};
const getComments = async (req, res) => {
  try {
    const comment_response = await Comment.findAll({
      include: [
        {
          model: User,
          attributes: ["username", "profile_picture"],
        },
      ],
    });
    if (comment_response.length > 0) {
      return res.status(200).json(comment_response);
    } else {
      return res.status(404).json({ message: "NOT FOUND COMMENT" });
    }
  } catch (error) {
    return res
      .status(500)
      .json({ message: error.message || "Internal Server Error" });
  }
};

export default { create_comment, getComments };
