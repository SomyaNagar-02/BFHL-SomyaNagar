const mongoose = require("mongoose");
const Ticket = require("../models/Ticket");
const { addSlaFields, isSlaBreached } = require("../utils/slaHelper");

const statusFlow = ["open", "in_progress", "resolved", "closed"];
const priorities = ["low", "medium", "high", "urgent"];

function isValidEmail(email) {
  // Simple email check. Good enough for a student project and easy to explain.
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function sendBadRequest(res, message) {
  return res.status(400).json({
    success: false,
    message
  });
}

async function createTicket(req, res) {
  try {
    const { subject, description, customerEmail, priority } = req.body;

    if (!subject || !description || !customerEmail || !priority) {
      return sendBadRequest(res, "subject, description, customerEmail and priority are required");
    }

    if (!isValidEmail(customerEmail)) {
      return sendBadRequest(res, "Please enter a valid customer email");
    }

    if (!priorities.includes(priority)) {
      return sendBadRequest(res, "Priority must be low, medium, high or urgent");
    }

    const ticket = await Ticket.create({
      subject,
      description,
      customerEmail,
      priority,
      status: "open"
    });

    res.status(201).json({
      success: true,
      data: addSlaFields(ticket)
    });
  } catch (error) {
    return sendBadRequest(res, error.message);
  }
}

async function getTickets(req, res) {
  try {
    const { status, priority, breached } = req.query;
    const filter = {};

    if (status) {
      if (!statusFlow.includes(status)) {
        return sendBadRequest(res, "Status filter is not valid");
      }
      filter.status = status;
    }

    if (priority) {
      if (!priorities.includes(priority)) {
        return sendBadRequest(res, "Priority filter is not valid");
      }
      filter.priority = priority;
    }

    const tickets = await Ticket.find(filter).sort({ createdAt: -1 });
    let ticketsWithSla = tickets.map(addSlaFields);

    if (breached === "true") {
      ticketsWithSla = ticketsWithSla.filter((ticket) => ticket.slaBreached);
    }

    res.json({
      success: true,
      count: ticketsWithSla.length,
      data: ticketsWithSla
    });
  } catch (error) {
    return sendBadRequest(res, error.message);
  }
}

async function getTicketStats(req, res) {
  try {
    const tickets = await Ticket.find();

    const statusCounts = {
      open: 0,
      in_progress: 0,
      resolved: 0,
      closed: 0
    };

    const priorityCounts = {
      low: 0,
      medium: 0,
      high: 0,
      urgent: 0
    };

    let breachedOpenTickets = 0;

    tickets.forEach((ticket) => {
      statusCounts[ticket.status] += 1;
      priorityCounts[ticket.priority] += 1;

      if (ticket.status === "open" && isSlaBreached(ticket)) {
        breachedOpenTickets += 1;
      }
    });

    res.json({
      success: true,
      data: {
        statusCounts,
        priorityCounts,
        breachedOpenTickets
      }
    });
  } catch (error) {
    return sendBadRequest(res, error.message);
  }
}

async function updateTicketStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return sendBadRequest(res, "Ticket id is not valid");
    }

    if (!status) {
      return sendBadRequest(res, "status is required");
    }

    if (!statusFlow.includes(status)) {
      return sendBadRequest(res, "Status must be open, in_progress, resolved or closed");
    }

    const ticket = await Ticket.findById(id);

    if (!ticket) {
      return sendBadRequest(res, "Ticket not found");
    }

    const oldIndex = statusFlow.indexOf(ticket.status);
    const newIndex = statusFlow.indexOf(status);
    const stepDifference = newIndex - oldIndex;

    if (stepDifference !== 1 && stepDifference !== -1 && stepDifference !== 0) {
      return sendBadRequest(res, "Status can only move one step forward or one step backward");
    }

    const oldStatus = ticket.status;
    ticket.status = status;

    if (status === "resolved" && oldStatus !== "resolved") {
      ticket.resolvedAt = new Date();
    }

    if (oldStatus === "resolved" && newIndex < oldIndex) {
      ticket.resolvedAt = null;
    }

    const updatedTicket = await ticket.save();

    res.json({
      success: true,
      data: addSlaFields(updatedTicket)
    });
  } catch (error) {
    return sendBadRequest(res, error.message);
  }
}

async function deleteTicket(req, res) {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return sendBadRequest(res, "Ticket id is not valid");
    }

    const ticket = await Ticket.findByIdAndDelete(id);

    if (!ticket) {
      return sendBadRequest(res, "Ticket not found");
    }

    res.json({
      success: true,
      message: "Ticket deleted successfully"
    });
  } catch (error) {
    return sendBadRequest(res, error.message);
  }
}

module.exports = {
  createTicket,
  getTickets,
  getTicketStats,
  updateTicketStatus,
  deleteTicket
};
