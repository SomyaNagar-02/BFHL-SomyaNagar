function Filters({ filters, onFilterChange }) {
  return (
    <section className="filters">
      <label>
        Priority
        <select
          value={filters.priority}
          onChange={(event) => onFilterChange("priority", event.target.value)}
        >
          <option value="">All priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="urgent">Urgent</option>
        </select>
      </label>

      <label className="checkbox-row">
        <input
          type="checkbox"
          checked={filters.breached}
          onChange={(event) => onFilterChange("breached", event.target.checked)}
        />
        Breached tickets only
      </label>
    </section>
  );
}

export default Filters;
