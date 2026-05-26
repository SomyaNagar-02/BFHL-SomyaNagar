import { useState } from "react";

const emptyForm = {
  subject: "",
  description: "",
  customerEmail: "",
  priority: "medium"
};

function TicketForm({ onCreateTicket }) {
  const [formData, setFormData] = useState(emptyForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!formData.subject || !formData.description || !formData.customerEmail) {
      setError("Please fill subject, description and customer email.");
      return;
    }

    try {
      setSaving(true);
      await onCreateTicket(formData);
      setFormData(emptyForm);
    } catch (err) {
      setError(err.response?.data?.message || "Could not create ticket.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="ticket-form" onSubmit={handleSubmit}>
      <h2>Create Ticket</h2>

      {error && <p className="form-error">{error}</p>}

      <label>
        Subject
        <input
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          placeholder="Example: Payment failed"
        />
      </label>

      <label>
        Description
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Write the issue in simple words"
          rows="4"
        />
      </label>

      <label>
        Customer Email
        <input
          name="customerEmail"
          value={formData.customerEmail}
          onChange={handleChange}
          placeholder="customer@example.com"
        />
      </label>

      <label>
        Priority
        <select name="priority" value={formData.priority} onChange={handleChange}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="urgent">Urgent</option>
        </select>
      </label>

      <button type="submit" disabled={saving}>
        {saving ? "Adding..." : "Add Ticket"}
      </button>
    </form>
  );
}

export default TicketForm;
