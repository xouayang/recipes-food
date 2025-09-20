import Joi from "joi";
export const signUpSchema = Joi.object({
  username: Joi.string().min(5).max(50).required(),
  email: Joi.string().max(90).email().required(),
  password: Joi.string()
    .min(8)
    .pattern(new RegExp("^(?=.*[a-z])")) // lowercase
    .pattern(new RegExp("^(?=.*[A-Z])")) // uppercase
    .pattern(new RegExp("^(?=.*[0-9])")) // number
    .pattern(new RegExp("^(?=.*[!@#$%^&*()_+\\-=[\\]{};':\"\\\\|,.<>/?])")) // special char
    .required()
    .messages({
      "string.base": "Password must be a string",
      "string.min": "Password must be at least 8 characters",
      "string.pattern.base":
        "Password must contain uppercase, lowercase, number, and special character",
    }),
  bio: Joi.string().max(500).required(),
});
// recipes schema validate 
export const recipesSchemeValidate = Joi.object({
     title:Joi.string().max(150).required(),
     description:Joi.string().required(),
     instructions:Joi.string().required(),
     prep_time:Joi.number().required(),
     cook_time:Joi.number().required(),
     servings:Joi.number().required(),
})
// ratings validate
export const ratingValidate = Joi.object({
  user_id:Joi.string().required(),
  recipe_id:Joi.string().required(),
  rating:Joi.number().min(1).max(5).required()
})