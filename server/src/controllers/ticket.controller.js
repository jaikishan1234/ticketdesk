import Ticket from "../models/ticket.model.js";

export const createTicket = async (req, res, next) => {
    try {
        const { title, description, priority } = req.body;

        const ticket = await Ticket.create({
            title,
            description,
            priority,
            status: "Open",
            creator: req.user._id
        });

        res.status(201).json({
            success: true,
            message: "Ticket created successfully",
            ticket
        });
    } catch (error) {
        next(error);
    }
};

export const getTickets = async (req, res, next) => {
    try {
        const tickets = await Ticket.find({ creator: req.user._id }).sort({
            createdAt: -1
        });

        res.status(200).json({
            success: true,
            message: "Tickets retrieved successfully",
            tickets
        });
    } catch (error) {
        next(error);
    }
};

export const getTicketById = async (req, res, next) => {
    try {
        const ticket = await Ticket.findOne({
            _id: req.params.id,
            creator: req.user._id
        });

        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Ticket retrieved successfully",
            ticket
        });
    } catch (error) {
        next(error);
    }
};

export const updateTicket = async (req, res, next) => {
    try {
        const existingTicket = await Ticket.findOne({
            _id: req.params.id,
            creator: req.user._id
        });

        if (!existingTicket) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found"
            });
        }

        if (existingTicket.status !== "Open") {
            return res.status(403).json({
                success: false,
                message: "Only open tickets can be updated"
            });
        }

        const updates = {};

        if (req.body.title !== undefined) {
            updates.title = req.body.title;
        }

        if (req.body.description !== undefined) {
            updates.description = req.body.description;
        }

        if (req.body.priority !== undefined) {
            updates.priority = req.body.priority;
        }

        const ticket = await Ticket.findOneAndUpdate(
            {
                _id: req.params.id,
                creator: req.user._id,
                status: "Open"
            },
            { $set: updates },
            { new: true, runValidators: true }
        );

        if (!ticket) {
            return res.status(403).json({
                success: false,
                message: "Only open tickets can be updated"
            });
        }

        res.status(200).json({
            success: true,
            message: "Ticket updated successfully",
            ticket
        });
    } catch (error) {
        next(error);
    }
};

export const deleteTicket = async (req, res, next) => {
    try {
        const existingTicket = await Ticket.findOne({
            _id: req.params.id,
            creator: req.user._id
        });

        if (!existingTicket) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found"
            });
        }

        if (existingTicket.status !== "Open") {
            return res.status(403).json({
                success: false,
                message: "Only open tickets can be deleted"
            });
        }

        const ticket = await Ticket.findOneAndDelete({
            _id: req.params.id,
            creator: req.user._id,
            status: "Open"
        });

        if (!ticket) {
            return res.status(403).json({
                success: false,
                message: "Only open tickets can be deleted"
            });
        }

        res.status(200).json({
            success: true,
            message: "Ticket deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};
