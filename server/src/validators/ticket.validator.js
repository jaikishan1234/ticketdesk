import { body, param } from "express-validator";

export const createTicketValidator = [
    body("title")
        .isString()
        .withMessage("Title must be a string")
        .bail()
        .trim()
        .notEmpty()
        .withMessage("Title is required")
        .isLength({ min: 5, max: 100 })
        .withMessage("Title must be between 5 and 100 characters"),
    body("description")
        .isString()
        .withMessage("Description must be a string")
        .bail()
        .trim()
        .notEmpty()
        .withMessage("Description is required")
        .isLength({ min: 10, max: 2000 })
        .withMessage("Description must be between 10 and 2000 characters"),
    body("priority")
        .isString()
        .withMessage("Priority must be a string")
        .bail()
        .notEmpty()
        .withMessage("Priority is required")
        .isIn(["Low", "Medium", "High"])
        .withMessage("Priority must be one of Low, Medium or High")
];

export const updateTicketValidator = [
    body("title")
        .optional()
        .isString()
        .withMessage("Title must be a string")
        .bail()
        .trim()
        .notEmpty()
        .withMessage("Title is required")
        .isLength({ min: 5, max: 100 })
        .withMessage("Title must be between 5 and 100 characters"),
    body("description")
        .optional()
        .isString()
        .withMessage("Description must be a string")
        .bail()
        .trim()
        .notEmpty()
        .withMessage("Description is required")
        .isLength({ min: 10, max: 2000 })
        .withMessage("Description must be between 10 and 2000 characters"),
    body("priority")
        .optional()
        .isString()
        .withMessage("Priority must be a string")
        .bail()
        .notEmpty()
        .withMessage("Priority is required")
        .isIn(["Low", "Medium", "High"])
        .withMessage("Priority must be one of Low, Medium or High"),
    body().custom((value, { req }) => {
        const editableFields = ["title", "description", "priority"];
        const hasEditableField = editableFields.some(
            (field) => (req.body || {})[field] !== undefined
        );

        if (!hasEditableField) {
            throw new Error("At least one editable field is required");
        }

        return true;
    })
];

export const ticketIdValidator = [
    param("id").isMongoId().withMessage("Invalid ticket ID")
];
