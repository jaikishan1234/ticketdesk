import express from "express";

import {
    createTicket,
    getTickets,
    getTicketById,
    updateTicket,
    deleteTicket
} from "../controllers/ticket.controller.js";
import {
    createTicketValidator,
    updateTicketValidator,
    ticketIdValidator
} from "../validators/ticket.validator.js";
import { validate } from "../middleware/validate.middleware.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.use(protect);

router.post("/", createTicketValidator, validate, createTicket);
router.get("/", getTickets);
router.get("/:id", ticketIdValidator, validate, getTicketById);
router.patch("/:id", ticketIdValidator, updateTicketValidator, validate, updateTicket);
router.delete("/:id", ticketIdValidator, validate, deleteTicket);

export default router;
