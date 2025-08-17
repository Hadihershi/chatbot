const Joi = require('joi')

// Validation schemas
const registerSchema = Joi.object({
  name: Joi.string().min(2).max(50).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
})

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
})

const messageSchema = Joi.object({
  message: Joi.string().min(1).max(1000).required()
})

// Validation middleware factory
const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body)
    
    if (error) {
      const errorMessage = error.details[0].message
      return res.status(400).json({ message: errorMessage })
    }
    
    next()
  }
}

module.exports = {
  validateRegister: validate(registerSchema),
  validateLogin: validate(loginSchema),
  validateMessage: validate(messageSchema)
}
