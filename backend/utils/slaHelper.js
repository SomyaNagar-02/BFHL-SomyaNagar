const slaMinutesByPriority = {
  urgent: 60,
  high: 4 * 60,
  medium: 24 * 60,
  low: 72 * 60
};

function getAgeMinutes(createdAt) {
  const createdTime = new Date(createdAt).getTime();
  const now = Date.now();

  return Math.floor((now - createdTime) / (1000 * 60));
}

function isSlaBreached(ticket) {
  // Closed and resolved tickets are done, so we only mark active tickets as breached.
  if (ticket.status === "resolved" || ticket.status === "closed") {
    return false;
  }

  const allowedMinutes = slaMinutesByPriority[ticket.priority];
  const ageMinutes = getAgeMinutes(ticket.createdAt);

  return ageMinutes > allowedMinutes;
}

function addSlaFields(ticket) {
  const plainTicket = ticket.toObject ? ticket.toObject() : ticket;

  return {
    ...plainTicket,
    ageMinutes: getAgeMinutes(plainTicket.createdAt),
    slaBreached: isSlaBreached(plainTicket)
  };
}

module.exports = {
  slaMinutesByPriority,
  getAgeMinutes,
  isSlaBreached,
  addSlaFields
};
