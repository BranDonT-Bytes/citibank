import React, { useState, useEffect } from "react";
import { getEngineers } from "../api/engineers.api";
import { getDeliverables, createDeliverable } from "../api/deliverables.api";

const RATE_PER_EMPLOYEE = 100;

export default function DeliverableForm({ projectId, onCreated }) {
  const [engineers, setEngineers] = useState([]);
  const [allDeliverables, setAllDeliverables] = useState([]);
  const [depSearch, setDepSearch] = useState("");

  const [form, setForm] = useState({
    title: "",
    description: "",
    engineerId: "",
    dependsOnIds: [],
  });

  useEffect(() => {
    getEngineers().then((r) => setEngineers(r.data || []));
    getDeliverables().then((r) => setAllDeliverables(r.data || []));
  }, []);

  const selectedEngineer = engineers.find(
    (e) => String(e.id) === String(form.engineerId)
  );

  const calculatedBudget =
    (selectedEngineer?.capacity || 0) * RATE_PER_EMPLOYEE;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((c) => ({
      ...c,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await createDeliverable({
      title: form.title.trim(),
      description: form.description || null,
      budget: calculatedBudget,
      cost: calculatedBudget,
      projectId: Number(projectId),
      engineerId: form.engineerId
        ? Number(form.engineerId)
        : null,
      dependsOnIds: form.dependsOnIds.map(Number),
    });

    setForm({
      title: "",
      description: "",
      engineerId: "",
      dependsOnIds: [],
    });

    setDepSearch("");
    onCreated?.();
  };

  const filteredDeliverables = allDeliverables.filter((d) =>
    d.title.toLowerCase().includes(depSearch.toLowerCase())
  );

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h3 style={{ color: "#fff" }}>Add Deliverable</h3>

      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Title"
        style={styles.input}
      />

      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Description"
        style={{ ...styles.input, minHeight: 80 }}
      />

      <select
        name="engineerId"
        value={form.engineerId}
        onChange={handleChange}
        style={styles.input}
      >
        <option value="">Assign Team</option>

        {engineers.map((e) => (
          <option key={e.id} value={e.id}>
            {e.name} ({e.capacity || 0} employees)
          </option>
        ))}
      </select>

      <div
        style={{
          background: "#0f172a",
          border: "1px solid #334155",
          borderRadius: 8,
          padding: 12,
          color: "#f1f5f9",
        }}
      >
        Team Cost: ${calculatedBudget.toLocaleString()}
      </div>

      <input
        value={depSearch}
        onChange={(e) => setDepSearch(e.target.value)}
        placeholder="Search dependencies..."
        style={styles.input}
      />

      <select
        multiple
        value={form.dependsOnIds}
        onChange={(e) =>
          setForm((c) => ({
            ...c,
            dependsOnIds: Array.from(
              e.target.selectedOptions
            ).map((o) => o.value),
          }))
        }
        style={{ ...styles.input, height: 140 }}
      >
        {filteredDeliverables.map((d) => (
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
    gap: 10,
  },
  input: {
    width: "100%",
    padding: 10,
    borderRadius: 8,
    background: "#0f172a",
    border: "1px solid #334155",
    color: "#fff",
  },
  button: {
    background: "#2563eb",
    color: "#fff",
    padding: 10,
    borderRadius: 8,
    border: 0,
  },
};