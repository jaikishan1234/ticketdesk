import express from "express";

import {
    getAllTickets,
    getTicketById,
    updateTicketStatus
} from "../controllers/admin.controller.js";
import {
    adminTicketQueryValidator,
    adminStatusUpdateValidator
} from "../validators/admin.validator.js";
import { ticketIdValidator } from "../validators/ticket.validator.js";
import { validate } from "../middleware/validate.middleware.js";
import { protect, adminOnly } from "../middleware/auth.middleware.js";

const router = express.Router();

router.use(protect);
router.use(adminOnly);

router.get("/tickets", adminTicketQueryValidator, validate, getAllTickets);
router.get("/tickets/:id", ticketIdValidator, validate, getTicketById);
router.patch(
    "/tickets/:id/status",
    ticketIdValidator,
    adminStatusUpdateValidator,
    validate,
    updateTicketStatus
);

export default router;
