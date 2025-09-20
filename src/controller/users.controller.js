import users from "../model/users.model.js";
import { signUpSchema } from "../validator/userValidate.js";
import becrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { uploadBufferToCloudinary } from "../helper/cloudinaryUpload.js";
uploadBufferToCloudinary;
dotenv.config();
const signUp = async (req, res) => {
  try {
    const { username, email, password, bio } = req.body;
    const { error } = signUpSchema.validate(
      { username, email, password, bio },
      { abortEarly: false }
    );
    if (error) {
      const messages = error.details.map((err) => err.message);
      return res.status(400).json({ message: messages });
    }
    const email_exists = await users.findOne({ where: { email: email } });
    if (email_exists) {
      return res.status(400).json({ message: "email already exists" });
    }
    let profile_picture_url = null;
    if (req.file) {
      const uploadResult = await uploadBufferToCloudinary(req.file.buffer, {
        folder: "recips",
        resource_type: "image",
      });
      profile_picture_url = uploadResult.secure_url;
    }
    const hashPassword = await becrypt.hash(password, 10);
    if (hashPassword) {
      const create = await users.create({
        username,
        email,
        password: hashPassword,
        profile_picture: profile_picture_url,
        bio,
      });
      return res.status(201).json(create);
    }
  } catch (error) {
    return res
      .status(500)
      .json({ message: error.message || "Internal Server Error" });
  }
};
const signIn = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email | !password) {
      return res.status(400).json({ message: "the body can not blank" });
    }
    const user = await users.findOne({ where: { email: email } });
    if (!user) {
      return res.status(404).json({ message: "User is not found" });
    }
    const comparePassword = await becrypt.compare(password, user.password);
    if (!comparePassword) {
      return res.status(400).json({ message: "Password is wrong" });
    }
    const token_info = {
      ID: user.id,
      USERNAME: user.username,
      EMAIL: user.email,
      IMAGE: user.profile_picture,
      BIO: user.bio,
      ROLE: user.role,
      STATUS: user.status,
    };
    const token = jwt.sign(token_info, process.env.SECRET_KEY, {
      expiresIn: "1d",
    });
    return res.status(200).json({ message: "SignIn Success", token: token });
  } catch (error) {
    return res
      .status(500)
      .json({ message: error.message || "Internal Server Error" });
  }
};
export default { signUp, signIn };
