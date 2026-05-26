function getActions(status) {
  if (status === "open") {
    return [{ label: "Start", status: "in_progress" }];
  }

  if (status === "in_progress") {
    return [{ label: "Resolve", status: "resolved" }];
  }

  if (status === "resolved") {
    return [
      { label: "Close", status: "closed" },
      { label: "Reopen", status: "in_progress" }
    ];
  }

  return [];
}

function formatAge(ageMinutes) {
  if (ageMinutes < 60) {
    return `${ageMinutes} min`;
  }

  const hours = Math.floor(ageMinutes / 60);
  return `${hours} hr`;
}

function TicketCard({ ticket, onStatusChange, onDelete }) {
  const actions = getActions(ticket.status);

  return (
    <article className={`ticket-card ${ticket.slaBreached ? "breached" : ""}`}>
      <div className="card-top">
        <h3>{ticket.subject}</h3>
        <span className={`priority-badge ${ticket.priority}`}>{ticket.priority}</span>
      </div>

      <p className="description">{ticket.description}</p>

      <div className="ticket-meta">
        <span>Age: {formatAge(ticket.ageMinutes)}</span>
        {ticket.slaBreached ? (
          <span className="sla-danger">SLA breached</span>
        ) : (
          <span className="sla-ok">SLA ok</span>
        )}
      </div>

      <div className="card-actions">
        {actions.map((action) => (
          <button
            key={action.status}
            type="button"
            onClick={() => onStatusChange(ticket._id, action.status)}
          >
            {action.label}
          </button>
        ))}
        <button type="button" className="delete-btn" onClick={() => onDelete(ticket._id)}>
          Delete
        </button>
      </div>
    </article>
  );
}

export default TicketCard;
