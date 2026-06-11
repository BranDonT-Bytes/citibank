import React from "react";
import { useNavigate } from "react-router-dom";
import RAGBadge from "./RAGBadge";

export default function ProjectCard({ project }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/projects/${project.id}`)}
      style={{
        background: "#1e293b",
        border: "1px solid #334155",
        borderRadius: "12px",
        padding: "1.5rem",
        cursor: "pointer",
        transition: "border-color 0.15s, transform 0.15s",
        display: "flex",
        flexDirection: "column",
        gap: "0.75rem",
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = "#60a5fa"; e.currentTarget.style.transform = "translateY(-2px)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = "#334155"; e.currentTarget.style.transform = "translateY(0)"; }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <h3 style={{ color: "#f1f5f9", margin: 0, fontSize: "1.05rem", fontWeight: 600 }}>{project.name}</h3>
        <RAGBadge status={project.ragStatus} />
      </div>

      <p style={{ color: "#94a3b8", margin: 0, fontSize: "0.875rem", lineHeight: 1.5 }}>
        {project.description || "No description"}
      </p>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "0.25rem" }}>
        {project.budget && (
          <Stat label="Budget" value={`$${Number(project.budget).toLocaleString()}`} />
        )}
        {project.startDate && <Stat label="Start" value={project.startDate} />}
        {project.endDate && <Stat label="End" value={project.endDate} />}
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div>
      <div style={{ color: "#64748b", fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</div>
      <div style={{ color: "#cbd5e1", fontSize: "0.85rem", fontWeight: 500 }}>{value}</div>
    </div>
  );
}