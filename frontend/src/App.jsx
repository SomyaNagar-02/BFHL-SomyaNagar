import { useEffect, useState } from "react";
import StatsStrip from "./components/StatsStrip.jsx";
import Filters from "./components/Filters.jsx";
import TicketForm from "./components/TicketForm.jsx";
import TicketBoard from "./components/TicketBoard.jsx";
import {
  createTicket,
  deleteTicket,
  getTickets,
  getTicketStats,
  updateTicketStatus
} from "./services/api.js";

function App() {
  const [tickets, setTickets] = useState([]);
  const [stats, setStats] = useState(null);
  const [filters, setFilters] = useState({
    priority: "",
    breached: false
  });
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");

  async function loadStats() {
    const response = await getTicketStats();
    setStats(response.data.data);
  }

  async function loadTickets() {
    try {
      setLoading(true);
      setPageError("");

      const params = {};

      if (filters.priority) {
        params.priority = filters.priority;
      }

      if (filters.breached) {
        params.breached = "true";
      }

      const response = await getTickets(params);
      setTickets(response.data.data);
      await loadStats();
    } catch (error) {
      setPageError(error.response?.data?.message || "Could not load tickets.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTickets();
  }, [filters]);

  function handleFilterChange(name, value) {
    setFilters({ ...filters, [name]: value });
  }

  async function handleCreateTicket(ticketData) {
    const response = await createTicket(ticketData);
    const newTicket = response.data.data;

    // If the new ticket matches current filters, show it right away.
    const matchesPriority = !filters.priority || newTicket.priority === filters.priority;
    const matchesBreached = !filters.breached || newTicket.slaBreached;

    if (matchesPriority && matchesBreached) {
      setTickets([newTicket, ...tickets]);
    }

    await loadStats();
  }

  async function handleStatusChange(id, status) {
    try {
      const response = await updateTicketStatus(id, status);
      const updatedTicket = response.data.data;

      setTickets(
        tickets.map((ticket) => (ticket._id === id ? updatedTicket : ticket))
      );

      await loadStats();
    } catch (error) {
      alert(error.response?.data?.message || "Could not update ticket.");
    }
  }

  async function handleDelete(id) {
    try {
      await deleteTicket(id);
      setTickets(tickets.filter((ticket) => ticket._id !== id));
      await loadStats();
    } catch (error) {
      alert(error.response?.data?.message || "Could not delete ticket.");
    }
  }

  return (
    <main className="app">
      <header className="app-header">
        <div>
          <p className="eyebrow">Support Ticket Board</p>
          <h1>DeskFlow</h1>
        </div>
      </header>

      <StatsStrip stats={stats} />

      <div className="workspace">
        <aside className="side-panel">
          <TicketForm onCreateTicket={handleCreateTicket} />
          <Filters filters={filters} onFilterChange={handleFilterChange} />
        </aside>

        <section className="main-panel">
          {pageError && <p className="page-error">{pageError}</p>}
          {loading ? (
            <div className="loading-box">Loading tickets...</div>
          ) : (
            <TicketBoard
              tickets={tickets}
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
            />
          )}
        </section>
      </div>
    </main>
  );
}

export default App;
