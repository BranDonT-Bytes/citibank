import React, { useState } from "react";
import { createDependency } from "../api/dependencies.api";

const RAG_OPTIONS = [
  { value: "GREEN", label: "GREEN", color: "#22c55e" },
  { value: "AMBER", label: "AMBER", color: "#f59e0b" },
  { value: "RED",   label: "RED",   color: "#ef4444" },
];

export default function DeliverableNode({
  deliverable,
  dependencies,
  allDeliverables,
  onComplete,
  onDeleteDeliverable,
  onUpdateRag,
  onRefresh,
  level = 0,
}) {
  const [open, setOpen]             = useState(false);
  const [selectedChild, setSelectedChild] = useState(null);
  const [addDepId, setAddDepId]     = useState("");
  const [deleting, setDeleting]     = useState(false);

  /* dependencies where THIS deliverable is the parent (outgoing) */
  const outgoing = (dependencies || []).filter(
    d => d.deliverable?.id === deliverable.id
  );

  const getDateRag = (date) => {
    if (!date) return { label: "NO DATE", color: "#64748b" };
    const diff = (new Date(date) - new Date()) / (1000 * 60 * 60 * 24);
    if (diff < 0)  return { label: "OVERDUE",  color: "#ef4444" };
    if (diff <= 7) return { label: "DUE SOON", color: "#f59e0b" };
    return              { label: "ON TRACK",  color: "#22c55e" };
  };

  const indent  = { marginLeft: `${level * 1.25}rem` };
  const ragInfo = RAG_OPTIONS.find(r => r.value === deliverable.ragStatus) || RAG_OPTIONS[0];
  const dateRag = getDateRag(deliverable.dueDate);

  const handleAddDependency = async () => {
    if (!addDepId || addDepId === String(deliverable.id)) return;
    await createDependency(deliverable.id, addDepId);
    setAddDepId("");
    onRefresh?.();
  };

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${deliverable.title}"? This cannot be undone.`)) return;
    setDeleting(true);
    try {
      await onDeleteDeliverable(deliverable.id);
    } finally {
      setDeleting(false);
    }
  };

  /* resolve teams — backend may return engineer (single) or engineers (array) */
  const teams = deliverable.engineers?.length
    ? deliverable.engineers
    : deliverable.engineer
      ? [deliverable.engineer]
      : [];

  return (
    <div style={{ borderLeft: "2px solid #334155", paddingLeft: 10 }}>

      {/* ── HEADER ── */}
      <div style={{ ...indent, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <button onClick={() => setOpen(o => !o)} style={btnStyle}>
            {open ? "−" : "+"}
          </button>
          <div>
            <div style={{ color: "#f1f5f9", fontWeight: 600 }}>{deliverable.title}</div>
            <div style={{ color: "#64748b", fontSize: 12 }}>
              {teams.length
                ? teams.map(t => t.name).join(", ")
                : "Unassigned"}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          {/* RAG pill */}
          <span style={{
            background: `${ragInfo.color}22`,
            color:       ragInfo.color,
            border:      `1px solid ${ragInfo.color}`,
            padding:     "2px 8px",
            borderRadius: 999,
            fontSize:    "0.72rem",
            fontWeight:  700,
          }}>
            {ragInfo.label}
          </span>
          <span style={{ color: "#94a3b8", fontSize: 12 }}>
            {deliverable.completed ? "✓ Done" : "Open"}
          </span>
        </div>
      </div>

      {/* ── EXPANDED PANEL ── */}
      {open && (
        <div style={{ marginTop: 10, ...indent }}>

          {/* Description */}
          {deliverable.description && (
            <div style={{ color: "#cbd5e1", fontSize: "0.9rem", marginBottom: 8, lineHeight: 1.6 }}>
              {deliverable.description}
            </div>
          )}

          {/* Due date */}
          <div style={{ fontSize: 12, color: "#94a3b8", marginBottom: 4 }}>
            Due:{" "}
            <span style={{ color: "#f1f5f9" }}>
              {deliverable.dueDate || "Not set"}
            </span>
            {deliverable.dueDate && (
              <span style={{ marginLeft: 8, color: dateRag.color, fontWeight: 600 }}>
                {dateRag.label}
              </span>
            )}
          </div>

          {/* Budget / Hours */}
          <div style={{ display: "flex", gap: 16, fontSize: 12, color: "#94a3b8", marginBottom: 10 }}>
            {deliverable.budget != null && (
              <span>Budget: <span style={{ color: "#f1f5f9" }}>${Number(deliverable.budget).toLocaleString()}</span></span>
            )}
            {deliverable.cost != null && (
              <span>Hours: <span style={{ color: "#f1f5f9" }}>{deliverable.cost}</span></span>
            )}
          </div>

          {/* Teams assigned */}
          {teams.length > 0 && (
            <div style={{ marginBottom: 10 }}>
              <div style={sectionLabel}>Teams</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 4 }}>
                {teams.map(t => (
                  <span key={t.id} style={teamBadge}>{t.name}</span>
                ))}
              </div>
            </div>
          )}

          {/* RAG toggle */}
          <div style={{ marginBottom: 12 }}>
            <div style={sectionLabel}>RAG Status</div>
            <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
              {RAG_OPTIONS.map(opt => (
                <button
                  key={opt.value}
                  onClick={() => onUpdateRag?.(deliverable, opt.value)}
                  style={{
                    padding:     "3px 12px",
                    borderRadius: 6,
                    border:      deliverable.ragStatus === opt.value
                                   ? `2px solid ${opt.color}`
                                   : "1px solid #334155",
                    background:  deliverable.ragStatus === opt.value
                                   ? `${opt.color}22`
                                   : "#0f172a",
                    color:       opt.color,
                    fontWeight:  700,
                    fontSize:    "0.72rem",
                    cursor:      "pointer",
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: "flex", gap: 6, marginBottom: 14 }}>
            <button
              onClick={() => onComplete(deliverable)}
              style={greenBtn}
              disabled={deliverable.completed}
            >
              ✓ Complete
            </button>

            {/* DELETE — clears dependency links then removes deliverable */}
            <button
              onClick={handleDelete}
              disabled={deleting}
              style={redBtn}
            >
              {deleting ? "Deleting…" : "Delete"}
            </button>
          </div>

          {/* Add dependency */}
          <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
            <select
              value={addDepId}
              onChange={e => setAddDepId(e.target.value)}
              style={selectStyle}
            >
              <option value="">Add dependency…</option>
              {allDeliverables
                .filter(d => d.id !== deliverable.id)
                .map(d => (
                  <option key={d.id} value={d.id}>{d.title}</option>
                ))}
            </select>
            <button onClick={handleAddDependency} style={blueBtn}>Add</button>
          </div>

          {/* Dependency list — NO "Remove link" button */}
          {outgoing.length > 0 && (
            <div>
              <div style={sectionLabel}>Depends on</div>
              <div style={{ marginTop: 4, display: "flex", flexDirection: "column", gap: 6 }}>
                {outgoing.map(dep => {
                  const child = dep.dependsOn || allDeliverables.find(d => d.id === dep.dependsOnId);
                  if (!child) return null;
                  const crag = getDateRag(child.dueDate);
                  return (
                    <div key={dep.id} style={{ paddingLeft: 8, borderLeft: "2px solid #1e3a5f" }}>
                      <span
                        onClick={() =>
                          setSelectedChild(selectedChild?.id === child.id ? null : child)
                        }
                        style={{ color: "#93c5fd", cursor: "pointer", fontSize: "0.875rem" }}
                      >
                        {child.title}
                      </span>
                      <span style={{ marginLeft: 8, color: crag.color, fontSize: "0.72rem", fontWeight: 600 }}>
                        {crag.label}
                      </span>

                      {selectedChild?.id === child.id && (
                        <div style={{ marginLeft: 16, marginTop: 8 }}>
                          <DeliverableNode
                            deliverable={child}
                            dependencies={dependencies}
                            allDeliverables={allDeliverables}
                            onComplete={onComplete}
                            onDeleteDeliverable={onDeleteDeliverable}
                            onUpdateRag={onUpdateRag}
                            onRefresh={onRefresh}
                            level={level + 1}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </div>
      )}
    </div>
  );
}

/* ── styles ── */
const sectionLabel = {
  color: "#64748b", fontSize: "0.72rem", fontWeight: 600,
  textTransform: "uppercase", letterSpacing: "0.05em",
};
const teamBadge = {
  background: "#0f172a", border: "1px solid #334155",
  color: "#94a3b8", padding: "2px 10px", borderRadius: 20, fontSize: "0.8rem",
};
const btnStyle   = { background: "#0f172a", border: "1px solid #334155", color: "#fff", padding: "3px 8px", borderRadius: 6, cursor: "pointer" };
const greenBtn   = { background: "#14532d", color: "#86efac", border: 0, padding: "6px 12px", borderRadius: 6, cursor: "pointer" };
const redBtn     = { background: "#7f1d1d", color: "#fca5a5", border: 0, padding: "6px 12px", borderRadius: 6, cursor: "pointer" };
const blueBtn    = { background: "#2563eb", color: "#fff",    border: 0, padding: "6px 12px", borderRadius: 6, cursor: "pointer" };
const selectStyle = { background: "#0f172a", border: "1px solid #334155", color: "#fff", padding: 6, borderRadius: 6, flex: 1 };