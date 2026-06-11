import React, { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

import { getProject, deleteProject } from "../api/projects.api";
import {
  getDeliverables,
  deleteDeliverable,
  updateDeliverable,
} from "../api/deliverables.api";

import { getDependencies, deleteDependency } from "../api/dependencies.api";

import DeliverableForm from "../components/DeliverableForm";
import DeliverableNode from "../components/DeliverableNode";

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [deliverables, setDeliverables] = useState([]);
  const [allDeliverables, setAllDeliverables] = useState([]);
  const [dependencies, setDependencies] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchAll = useCallback(async () => {
    const [projRes, delRes] = await Promise.all([
      getProject(id),
      getDeliverables(),
    ]);

    setProject(projRes.data);
    setAllDeliverables(delRes.data || []);

    setDeliverables(
      (delRes.data || []).filter(d => d.project?.id === Number(id))
    );

    const depRes = await getDependencies();
    setDependencies(depRes.data || []);

    setLoading(false);
  }, [id]);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const handleDeleteProject = async () => {
    if (!window.confirm("Delete project?")) return;
    await deleteProject(id);
    navigate("/");
  };

  const handleComplete = async (d) => {
    await updateDeliverable(d.id, {
      ...d,
      completed: true,
      project: { id: d.project.id },
      engineer: d.engineer ? { id: d.engineer.id } : null,
    });
    fetchAll();
  };

  const handleDeleteDeliverable = async (deliverableId) => {
    if (!window.confirm("Delete deliverable from project?")) return;
    await deleteDeliverable(deliverableId);
    fetchAll();
  };

  // ✅ NEW: delete dependency relationship only
  const handleDeleteDependency = async (depId) => {
    if (!window.confirm("Remove this dependency link?")) return;
    await deleteDependency(depId);
    fetchAll();
  };

  const filtered = deliverables.filter(d =>
    d.title.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p style={{ padding: 20, color: "#64748b" }}>Loading…</p>;
  if (!project) return <p style={{ padding: 20, color: "#ef4444" }}>Not found</p>;

  return (
    <div style={{ padding: 24, maxWidth: 1000, margin: "0 auto" }}>
      <Link to="/" style={{ color: "#60a5fa" }}>← Back</Link>

      {/* HEADER */}
      <div style={card}>
        <h1 style={{ color: "#f1f5f9" }}>{project.name}</h1>
        <p style={{ color: "#94a3b8" }}>{project.description}</p>

        <div style={{ display: "flex", gap: 20 }}>
          <Info label="Budget" value={formatMoney(project.budget)} />
          <Info label="Deliverables" value={deliverables.length} />
          <Info label="Completed" value={deliverables.filter(d => d.completed).length} />
        </div>
        <div style={{ display: "flex", gap: 20, marginTop: 10 }}>
        <Info label="Start Date" value={project.startDate || "Not set"} />
        <Info label="End Date" value={project.endDate || "Not set"} />
        </div>

        <button onClick={handleDeleteProject} style={dangerBtn}>
          Delete Project
        </button>
      </div>

      {/* FORM */}
      <div style={{ marginTop: 20 }}>
        <DeliverableForm projectId={Number(id)} onCreated={fetchAll} />
      </div>

      {/* SEARCH */}
      <div style={{ marginTop: 20 }}>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search deliverables..."
          style={searchStyle}
        />
      </div>

      {/* LIST */}
      <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 12 }}>
        {filtered.map(d => (
          <div key={d.id} style={card}>
            <DeliverableNode
              deliverable={d}
              dependencies={dependencies}
              allDeliverables={allDeliverables}
              onComplete={handleComplete}
              onDeleteDeliverable={handleDeleteDeliverable}
              onDeleteDependency={handleDeleteDependency}   // ✅ HERE
              onRefresh={fetchAll}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/* HELPERS */
function formatMoney(value) {
  if (!value && value !== 0) return "-";
  return `$${Number(value).toLocaleString()}`;
}

function Info({ label, value }) {
  return (
    <div>
      <div style={{ color: "#64748b", fontSize: 12 }}>{label}</div>
      <div style={{ color: "#f1f5f9", fontWeight: 600 }}>{value}</div>
    </div>
  );
}

/* STYLES */
const card = {
  background: "#1e293b",
  border: "1px solid #334155",
  padding: 16,
  borderRadius: 10,
};

const dangerBtn = {
  marginTop: 10,
  background: "#7f1d1d",
  color: "#fca5a5",
  border: 0,
  padding: "6px 10px",
  borderRadius: 6,
};

const searchStyle = {
  width: "100%",
  padding: 10,
  borderRadius: 8,
  background: "#0f172a",
  border: "1px solid #334155",
  color: "#f1f5f9",
};