import React from "react";
import { useState, useEffect } from "react";
import { getProjects } from "../api/projects.api";
import ProjectCard from "../components/ProjectCard";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getProjects()
        .then(r => {
        console.log("PROJECT RESPONSE:", r.data);
        setProjects(Array.isArray(r.data) ? r.data : []);
        })
        .catch(() => {
        setError("Could not load projects. Is the backend running?");
        setProjects([]);
        })
        .finally(() => setLoading(false));
    }, []);

  return (
    <div style={{ padding: "2rem", maxWidth: "1100px", margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ color: "#f1f5f9", margin: 0, fontSize: "1.75rem", fontWeight: 700 }}>Projects</h1>
          <p style={{ color: "#64748b", margin: "0.25rem 0 0" }}>{projects.length} active project{projects.length !== 1 ? "s" : ""}</p>
        </div>
        <Link to="/projects/new" style={{
          background: "#2563eb", color: "#fff", textDecoration: "none",
          padding: "0.65rem 1.25rem", borderRadius: "8px", fontWeight: 600, fontSize: "0.9rem",
        }}>
          + New Project
        </Link>
      </div>

      {loading && <p style={{ color: "#64748b" }}>Loading…</p>}
      {error && <div style={{ background: "#fee2e2", color: "#b91c1c", padding: "1rem", borderRadius: "8px" }}>{error}</div>}

      {!loading && !error && projects.length === 0 && (
        <div style={{ textAlign: "center", padding: "4rem", color: "#475569" }}>
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📋</div>
          <p style={{ fontSize: "1.1rem" }}>No projects yet.</p>
          <Link to="/projects/new" style={{ color: "#60a5fa" }}>Create your first project →</Link>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1.25rem" }}>
        {projects.map(p => <ProjectCard key={p.id} project={p} />)}
      </div>
    </div>
  );
}