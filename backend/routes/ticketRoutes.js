const express = require("express");
const {
  createTicket,
  getTickets,
  getTicketStats,
  updateTicketStatus,
  deleteTicket
} = require("../controllers/ticketController");

const router = express.Router();

router.post("/", createTicket);
router.get("/", getTickets);

// Keep this before /:id, otherwise "stats" will be treated like an id.
router.get("/stats", getTicketStats);

router.patch("/:id", updateTicketStatus);
router.delete("/:id", deleteTicket);

module.exports = router;
