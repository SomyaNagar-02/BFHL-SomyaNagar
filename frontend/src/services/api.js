import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const api = axios.create({
  baseURL: API_URL
});

export function getTickets(filters) {
  return api.get("/tickets", { params: filters });
}

export function getTicketStats() {
  return api.get("/tickets/stats");
}

export function createTicket(ticketData) {
  return api.post("/tickets", ticketData);
}

export function updateTicketStatus(id, status) {
  return api.patch(`/tickets/${id}`, { status });
}

export function deleteTicket(id) {
  return api.delete(`/tickets/${id}`);
}
