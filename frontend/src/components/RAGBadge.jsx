import React from "react";
const colors = {
  RED:   { bg: "#fee2e2", text: "#b91c1c", dot: "#ef4444" },
  AMBER: { bg: "#fef3c7", text: "#b45309", dot: "#f59e0b" },
  GREEN: { bg: "#dcfce7", text: "#15803d", dot: "#22c55e" },
};

export default function RAGBadge({ status }) {
  const c = colors[status] || colors.AMBER;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: "0.35rem",
      background: c.bg, color: c.text,
      padding: "0.2rem 0.65rem", borderRadius: "999px",
      fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.04em",
    }}>
      <span style={{ width: 7, height: 7, borderRadius: "50%", background: c.dot, display: "inline-block" }} />
      {status}
    </span>
  );
}