import React, { useState, useEffect } from "react";
import { getEngineers } from "../api/engineers.api";
import { getDeliverables, createDeliverable } from "../api/deliverables.api";

export default function DeliverableForm({ projectId, onCreated }) {
  const [engineers, setEngineers] = useState([]);
  const [allDeliverables, setAllDeliverables] = useState([]);
  const [depSearch, setDepSearch] = useState("");

  const [form, setForm] = useState({
    title: "",
    description: "",
    budget: "",
    cost: "",
    engineerId: "",
    dueDate: "",
    dependsOnIds: []
  });

  useEffect(() => {
    getEngineers().then(r => setEngineers(r.data || []));
    getDeliverables().then(r => setAllDeliverables(r.data || []));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(c => ({ ...c, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await createDeliverable({
      title: form.title.trim(),
      description: form.description || null,   // ✅ RESTORED
      budget: form.budget ? Number(form.budget) : null,
      cost: form.cost ? Number(form.cost) : null,
      projectId: Number(projectId),
      engineerId: form.engineerId ? Number(form.engineerId) : null,
      dueDate: form.dueDate || null,
      dependsOnIds: form.dependsOnIds.map(Number)
    });

    setForm({
      title: "",
      description: "",
      budget: "",
      cost: "",
      engineerId: "",
      dueDate: "",
      dependsOnIds: []
    });

    setDepSearch("");
    onCreated?.();
  };

  const filteredDeliverables = allDeliverables.filter(d =>
    d.title.toLowerCase().includes(depSearch.toLowerCase())
  );

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h3 style={{ color: "#fff" }}>Add Deliverable</h3>

      {/* TITLE */}
      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Title"
        style={styles.input}
      />

      {/* DESCRIPTION (RESTORED) */}
      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Description"
        style={{ ...styles.input, minHeight: 80 }}
      />

      {/* TEAM + BUDGET */}
      <div style={styles.row}>
        <select
          name="engineerId"
          value={form.engineerId}
          onChange={handleChange}
          style={styles.input}
        >
          <option value="">Assign Team Member</option>
          {engineers.map(e => (
            <option key={e.id} value={e.id}>
              {e.name}
            </option>
          ))}
        </select>

        <input
          name="budget"
          value={form.budget}
          onChange={handleChange}
          placeholder="Budget ($)"
          style={styles.input}
        />
      </div>

      {/* HOURS + DUE DATE */}
      <div style={styles.row}>
        <input
          name="cost"
          value={form.cost}
          onChange={handleChange}
          placeholder="Hours"
          style={styles.input}
        />

        <input
          type="date"
          name="dueDate"
          value={form.dueDate}
          onChange={handleChange}
          style={styles.input}
        />
      </div>

      {/* SEARCH (MUST BE ABOVE LIST) */}
      <input
        value={depSearch}
        onChange={(e) => setDepSearch(e.target.value)}
        placeholder="Search dependencies..."
        style={styles.input}
      />

      {/* DEPENDENCIES */}
      <select
        multiple
        value={form.dependsOnIds}
        onChange={(e) =>
          setForm(c => ({
            ...c,
            dependsOnIds: Array.from(e.target.selectedOptions).map(o => o.value)
          }))
        }
        style={{ ...styles.input, height: 140 }}
      >
        {filteredDeliverables.map(d => (
          <option key={d.id} value={d.id}>
            {d.title}
          </option>
        ))}
      </select>

      <button type="submit" style={styles.button}>
        + Add Deliverable
      </button>
    </form>
  );
}

const styles = {
  form: {
    background: "#111827",
    padding: 16,
    borderRadius: 12,
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },
  row: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px"
  },
  input: {
    width: "100%",
    padding: 10,
    borderRadius: 8,
    background: "#0f172a",
    border: "1px solid #334155",
    color: "#fff"
  },
  button: {
    background: "#2563eb",
    color: "#fff",
    padding: 10,
    borderRadius: 8,
    border: 0
  }
};