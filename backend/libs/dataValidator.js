const { check, validationResult , body} = require("express-validator");

// Validation middleware array
exports.validateUser = [
  check("name")
    .trim()
    .notEmpty()
    .withMessage("Name is missing!")
    .isLength({ min: 3, max: 20 })
    .withMessage("Name must be between 3 to 20 characters"),

  check("email")
    .trim()
    .notEmpty()
    .withMessage("Email is missing!")
    .isEmail()
    .withMessage("Email is invalid")
    .normalizeEmail(),

  check("password")
    .trim()
    .notEmpty()
    .withMessage("Password is missing!")
    .isLength({ min: 8, max: 30 })
    .withMessage("Password must be 8 to 30 characters long")
];

// Handler to return first validation error
exports.validate = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();

  return res.status(400).json({
    success: false,
    error: errors.array()[0].msg
  });
};

// ✅ Chat Completion Validation
exports.chatCompletionValidator = [
  body("message")
    .trim()
    .notEmpty()
    .withMessage("Message is required")
];
