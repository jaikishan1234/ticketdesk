import { body } from "express-validator";

export const registerValidator = [
    body("name")
        .isString()
        .withMessage("Name must be a string")
        .bail()
        .trim()
        .notEmpty()
        .withMessage("Name is required")
        .isLength({ min: 2, max: 50 })
        .withMessage("Name must be between 2 and 50 characters"),
    body("email")
        .isString()
        .withMessage("Email must be a string")
        .bail()
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("A valid email is required")
        .toLowerCase(),
    body("password")
        .isString()
        .withMessage("Password must be a string")
        .bail()
        .isLength({ min: 8 })
        .withMessage("Password must be at least 8 characters")
        .custom((value) => {
            if (typeof value === "string" && Buffer.byteLength(value, "utf8") > 72) {
                throw new Error("Password must not exceed 72 bytes");
            }

            return true;
        })
];

export const loginValidator = [
    body("email")
        .isString()
        .withMessage("Email must be a string")
        .bail()
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("A valid email is required")
        .toLowerCase(),
    body("password")
        .isString()
        .withMessage("Password must be a string")
        .bail()
        .notEmpty()
        .withMessage("Password is required")
        .custom((value) => {
            if (typeof value === "string" && Buffer.byteLength(value, "utf8") > 72) {
                throw new Error("Password must not exceed 72 bytes");
            }

            return true;
        })
];
