import { validationResult } from "express-validator";

export const validate = (req, res, next) => {
    const result = validationResult(req);

    if (!result.isEmpty()) {
        // Return only field names and messages so submitted values (especially passwords) are never exposed.
        const errors = result.array().map((error) => ({
            field: error.path,
            message: error.msg
        }));

        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors
        });
    }

    next();
};
