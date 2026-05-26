import TicketCard from "./TicketCard.jsx";

const columns = [
  { title: "Open", status: "open" },
  { title: "In Progress", status: "in_progress" },
  { title: "Resolved", status: "resolved" },
  { title: "Closed", status: "closed" }
];

function TicketBoard({ tickets, onStatusChange, onDelete }) {
  return (
    <section className="board">
      {columns.map((column) => {
        const columnTickets = tickets.filter((ticket) => ticket.status === column.status);

        return (
          <div className="board-column" key={column.status}>
            <div className="column-title">
              <h2>{column.title}</h2>
              <span>{columnTickets.length}</span>
            </div>

            <div className="cards-list">
              {columnTickets.length === 0 && <p className="empty-text">No tickets here</p>}

              {columnTickets.map((ticket) => (
                <TicketCard
                  key={ticket._id}
                  ticket={ticket}
                  onStatusChange={onStatusChange}
                  onDelete={onDelete}
                />
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}

export default TicketBoard;
