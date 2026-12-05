import { body, query } from "express-validator";

export const adminTicketQueryValidator = [
    query("status")
        .optional()
        .isString()
        .withMessage("Status must be a string")
        .bail()
        .isIn(["Open", "In Progress", "Resolved"])
        .withMessage("Status must be one of Open, In Progress or Resolved"),
    query("priority")
        .optional()
        .isString()
        .withMessage("Priority must be a string")
        .bail()
        .isIn(["Low", "Medium", "High"])
        .withMessage("Priority must be one of Low, Medium or High"),
    query("search")
        .optional()
        .isString()
        .withMessage("Search must be a string")
        .bail()
        .trim()
        .isLength({ max: 100 })
        .withMessage("Search must not exceed 100 characters")
];

export const adminStatusUpdateValidator = [
    body("status")
        .isString()
        .withMessage("Status must be a string")
        .bail()
        .notEmpty()
        .withMessage("Status is required")
        .bail()
        .isIn(["Open", "In Progress", "Resolved"])
        .withMessage("Status must be one of Open, In Progress or Resolved")
];
