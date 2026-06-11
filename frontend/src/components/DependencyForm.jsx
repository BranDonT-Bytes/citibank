import React, { useState, useEffect } from "react";
import { createDependency } from "../api/dependencies.api";

export default function DependencyForm({ deliverables, onCreated, defaultDeliverableId }) {
  const [deliverableId, setDeliverableId] = useState("");
  const [dependsOnId, setDependsOnId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (defaultDeliverableId) {
      setDeliverableId(String(defaultDeliverableId));
    }
  }, [defaultDeliverableId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (deliverableId === dependsOnId) return setError("A deliverable cannot depend on itself.");
    setLoading(true);
    setError(null);
    try {
      await createDependency(deliverableId, dependsOnId);
      setDeliverableId(""); setDependsOnId("");
      onCreated();
    } catch {
      setError("Failed to create dependency.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
      {error && <div style={errStyle}>{error}</div>}
      <div style={{ display: "flex", gap: "0.75rem", alignItems: "center", flexWrap: "wrap" }}>
        <select value={deliverableId} onChange={e => setDeliverableId(e.target.value)} required style={sel}>
          <option value="">Deliverable A (the dependent)</option>
          {deliverables.map(d => <option key={d.id} value={d.id}>{d.title}</option>)}
        </select>
        <span style={{ color: "#64748b", fontWeight: 700 }}>depends on</span>
        <select value={dependsOnId} onChange={e => setDependsOnId(e.target.value)} required style={sel}>
          <option value="">Deliverable B (the dependency)</option>
          {deliverables.map(d => <option key={d.id} value={d.id}>{d.title}</option>)}
        </select>
        <button type="submit" disabled={loading} style={btn}>
          {loading ? "Linking…" : "Create Link"}
        </button>
      </div>
    </form>
  );
}

const sel = {
  background: "#0f172a", border: "1px solid #334155", color: "#f1f5f9",
  padding: "0.6rem 0.9rem", borderRadius: "8px", fontSize: "0.875rem", minWidth: "200px",
};
const btn = {
  background: "#7c3aed", color: "#fff", border: "none",
  padding: "0.65rem 1.25rem", borderRadius: "8px", cursor: "pointer", fontWeight: 600, fontSize: "0.875rem",
};
const errStyle = {
  background: "#fee2e2", color: "#b91c1c", padding: "0.5rem 1rem", borderRadius: "8px", fontSize: "0.85rem",
};