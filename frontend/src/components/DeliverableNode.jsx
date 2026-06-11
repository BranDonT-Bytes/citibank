import React, { useState } from "react";
import { createDependency } from "../api/dependencies.api";

export default function DeliverableNode({
  deliverable,
  dependencies,
  allDeliverables,
  onComplete,
  onDeleteDeliverable,
  onDeleteDependency,
  onRefresh,
  level = 0,
}) {
  const [open, setOpen] = useState(false);
  const [selectedChild, setSelectedChild] = useState(null);
  const [addDepId, setAddDepId] = useState("");

  const outgoing = (dependencies || []).filter(
    d => d.deliverable?.id === deliverable.id
  );

  const getRag = (date) => {
    if (!date) return { label: "NO DATE", color: "#64748b" };

    const now = new Date();
    const due = new Date(date);
    const diff = (due - now) / (1000 * 60 * 60 * 24);

    if (diff < 0) return { label: "OVERDUE", color: "#ef4444" };
    if (diff <= 7) return { label: "DUE SOON", color: "#f59e0b" };
    return { label: "OK", color: "#22c55e" };
  };

  const indent = { marginLeft: `${level * 1.25}rem` };

  const handleAddDependency = async () => {
    if (!addDepId || addDepId === String(deliverable.id)) return;
    await createDependency(deliverable.id, addDepId);
    setAddDepId("");
    onRefresh?.();
  };

  return (
    <div style={{ borderLeft: "2px solid #334155", paddingLeft: 10 }}>

      {/* HEADER */}
      <div style={{ ...indent, display: "flex", justifyContent: "space-between" }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <button onClick={() => setOpen(!open)} style={btn}>
            {open ? "−" : "+"}
          </button>

          <div>
            <div style={{ color: "#f1f5f9", fontWeight: 600 }}>
              {deliverable.title}
            </div>

            <div style={{ color: "#64748b", fontSize: 12 }}>
              {deliverable.engineer?.name || "Unassigned"}
            </div>
          </div>
        </div>

        <div style={{ color: "#94a3b8", fontSize: 12 }}>
          {deliverable.completed ? "Completed" : "Open"}
        </div>
      </div>

      {/* EXPANDED */}
      {open && (
        <div style={{ marginTop: 10, ...indent }}>

          <div style={{ color: "#cbd5e1" }}>
            {deliverable.description}
          </div>

          {/* DUE DATE + RAG */}
          <div style={{ marginTop: 6, fontSize: 12, color: "#94a3b8" }}>
            Due: {deliverable.dueDate || "Not set"}{" "}
            <span style={{ marginLeft: 8, color: getRag(deliverable.dueDate).color }}>
              {getRag(deliverable.dueDate).label}
            </span>
          </div>

          {/* ACTIONS */}
          <div style={{ marginTop: 10, display: "flex", gap: 6 }}>
            <button onClick={() => onComplete(deliverable)} style={greenBtn}>
              Complete
            </button>

            <button onClick={() => onDeleteDeliverable(deliverable.id)} style={redBtn}>
              Delete
            </button>
          </div>

          {/* ADD DEPENDENCY */}
          <div style={{ marginTop: 10, display: "flex", gap: 6 }}>
            <select
              value={addDepId}
              onChange={(e) => setAddDepId(e.target.value)}
              style={select}
            >
              <option value="">Add dependency...</option>
              {allDeliverables.map(d => (
                <option key={d.id} value={d.id}>
                  {d.title}
                </option>
              ))}
            </select>

            <button onClick={handleAddDependency} style={blueBtn}>
              Add
            </button>
          </div>

          {/* DEPENDENCIES */}
          <div style={{ marginTop: 12 }}>
            {outgoing.map(dep => {
              const child =
                dep.dependsOn ||
                allDeliverables.find(d => d.id === dep.dependsOnId);

              if (!child) return null;

              const rag = getRag(dep.dueDate);

              return (
                <div key={dep.id} style={{ marginTop: 10 }}>

                  <div
                    onClick={() => setSelectedChild(child)}
                    style={depItem}
                  >
                    {child.title}
                    <span style={{ marginLeft: 8, color: rag.color }}>
                      • {rag.label}
                    </span>
                  </div>

                  {/* DELETE RELATIONSHIP ONLY */}
                  <button
                    onClick={() => onDeleteDependency(dep.id)}
                    style={smallRed}
                  >
                    Remove link
                  </button>

                  {/* RECURSIVE NODE */}
                  {selectedChild?.id === child.id && (
                    <div style={{ marginLeft: 20, marginTop: 8 }}>
                      <DeliverableNode
                        deliverable={child}
                        dependencies={dependencies}
                        allDeliverables={allDeliverables}
                        onComplete={onComplete}
                        onDeleteDeliverable={onDeleteDeliverable}
                        onDeleteDependency={onDeleteDependency}
                        onRefresh={onRefresh}
                        level={level + 1}
                      />

                      <button onClick={() => setSelectedChild(null)} style={btn}>
                        Close
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      )}
    </div>
  );
}

/* STYLES */
const btn = { background: "#0f172a", border: "1px solid #334155", color: "#fff", padding: 4, borderRadius: 6 };
const greenBtn = { background: "#14532d", color: "#86efac", border: 0, padding: 6, borderRadius: 6 };
const redBtn = { background: "#7f1d1d", color: "#fca5a5", border: 0, padding: 6, borderRadius: 6 };
const blueBtn = { background: "#2563eb", color: "#fff", border: 0, padding: 6, borderRadius: 6 };
const select = { background: "#0f172a", border: "1px solid #334155", color: "#fff", padding: 6, borderRadius: 6 };
const depItem = { color: "#93c5fd", cursor: "pointer", padding: 4 };
const smallRed = { background: "transparent", border: "1px solid #7f1d1d", color: "#fca5a5", padding: "2px 6px", borderRadius: 6 };