import Ticket from "../models/ticket.model.js";

export const getAllTickets = async (req, res, next) => {
    try {
        const { status, priority, search } = req.query;
        const trimmedSearch = search?.trim();
        const filter = {};

        if (status) {
            filter.status = status;
        }

        if (priority) {
            filter.priority = priority;
        }

        if (trimmedSearch) {
            const escapedSearch = trimmedSearch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            filter.title = { $regex: escapedSearch, $options: "i" };
        }

        const tickets = await Ticket.find(filter)
            .populate("creator", "name email")
            .sort({ createdAt: -1 });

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
        const ticket = await Ticket.findById(req.params.id).populate(
            "creator",
            "name email"
        );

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

export const updateTicketStatus = async (req, res, next) => {
    try {
        const { status } = req.body;

        const ticket = await Ticket.findByIdAndUpdate(
            req.params.id,
            { $set: { status } },
            { new: true, runValidators: true }
        ).populate("creator", "name email");

        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Ticket status updated successfully",
            ticket
        });
    } catch (error) {
        next(error);
    }
};
