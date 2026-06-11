import React, { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

import { getProject, deleteProject } from "../api/projects.api";
import {
  getDeliverables,
  deleteDeliverable,
  updateDeliverable,
} from "../api/deliverables.api";
import { getDependencies } from "../api/dependencies.api";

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
    try {
      setLoading(true);

      const [projRes, delRes, depRes] = await Promise.all([
        getProject(id),
        getDeliverables(),
        getDependencies(),
      ]);

      const projectData = projRes?.data || null;
      const deliverableData = delRes?.data || [];

      setProject(projectData);
      setAllDeliverables(deliverableData);

      setDeliverables(
        deliverableData.filter(
          (d) => d.project?.id === Number(id)
        )
      );

      setDependencies(depRes?.data || []);
    } catch (error) {
      console.error("Failed loading project:", error);
      setProject(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const handleDeleteProject = async () => {
    if (!window.confirm("Delete this project and all its deliverables?")) {
      return;
    }

    try {
      await deleteProject(id);
      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Unable to delete project.");
    }
  };

  const handleComplete = async (d) => {
    try {
      await updateDeliverable(d.id, {
        ...d,
        completed: true,
        project: d.project ? { id: d.project.id } : null,
        engineer: d.engineer ? { id: d.engineer.id } : null,
      });

      fetchAll();
    } catch (error) {
      console.error(error);
    }
  };

  const handleUpdateRag = async (d, ragStatus) => {
    try {
      await updateDeliverable(d.id, {
        ...d,
        ragStatus,
        project: d.project ? { id: d.project.id } : null,
        engineer: d.engineer ? { id: d.engineer.id } : null,
      });

      fetchAll();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDeleteDeliverable = async (deliverableId) => {
    try {
      await deleteDeliverable(deliverableId);
      fetchAll();
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) {
    return (
      <p style={{ padding: 20, color: "#64748b" }}>
        Loading...
      </p>
    );
  }

  if (!project) {
    return (
      <div style={{ padding: 20 }}>
        <Link to="/" style={{ color: "#60a5fa" }}>
          ← Back
        </Link>

        <h2 style={{ color: "#ef4444", marginTop: 20 }}>
          Project not found
        </h2>
      </div>
    );
  }

  const filtered = deliverables.filter((d) =>
    (d.title || "")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const plannedBudget = project?.budget ?? 0;

  const usedBudget = deliverables.reduce(
    (sum, d) => sum + (d.budget || 0),
    0
  );

  const remainingBudget = plannedBudget - usedBudget;

  return (
    <div style={{ padding: 24, maxWidth: 1000, margin: "0 auto" }}>
      <Link to="/" style={{ color: "#60a5fa" }}>
        ← Back
      </Link>

      <div style={card}>
        <h1 style={{ color: "#f1f5f9", margin: "0 0 0.25rem" }}>
          {project.name}
        </h1>

        <p style={{ color: "#94a3b8", margin: "0 0 1rem" }}>
          {project.description}
        </p>

        <div
          style={{
            display: "flex",
            gap: 20,
            flexWrap: "wrap",
          }}
        >
          <Info
            label="Budget Usage"
            value={`${formatMoney(
              usedBudget
            )} / ${formatMoney(plannedBudget)}`}
          />

          <Info
            label="Remaining"
            value={formatMoney(remainingBudget)}
          />

          <Info
            label="Deliverables"
            value={deliverables.length}
          />

          <Info
            label="Completed"
            value={
              deliverables.filter((d) => d.completed).length
            }
          />

          <Info
            label="Start Date"
            value={project.startDate || "Not set"}
          />

          <Info
            label="End Date"
            value={project.endDate || "Not set"}
          />
        </div>

        <button
          onClick={handleDeleteProject}
          style={dangerBtn}
        >
          Delete Project
        </button>
      </div>

      <div style={{ marginTop: 20 }}>
        <DeliverableForm
          projectId={Number(id)}
          onCreated={fetchAll}
        />
      </div>

      <div style={{ marginTop: 20 }}>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search deliverables..."
          style={searchStyle}
        />
      </div>

      <div
        style={{
          marginTop: 16,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {filtered.map((d) => (
          <div key={d.id} style={card}>
            <DeliverableNode
              deliverable={d}
              dependencies={dependencies}
              allDeliverables={allDeliverables}
              onComplete={handleComplete}
              onDeleteDeliverable={handleDeleteDeliverable}
              onUpdateRag={handleUpdateRag}
              onRefresh={fetchAll}
            />
          </div>
        ))}

        {filtered.length === 0 && (
          <div
            style={{
              textAlign: "center",
              padding: "2rem",
              color: "#475569",
            }}
          >
            No deliverables yet — add one above.
          </div>
        )}
      </div>
    </div>
  );
}

function formatMoney(v) {
  if (v == null) return "—";
  return `$${Number(v).toLocaleString()}`;
}

function Info({ label, value }) {
  return (
    <div>
      <div
        style={{
          color: "#64748b",
          fontSize: 12,
        }}
      >
        {label}
      </div>

      <div
        style={{
          color: "#f1f5f9",
          fontWeight: 600,
        }}
      >
        {value}
      </div>
    </div>
  );
}

const card = {
  background: "#1e293b",
  border: "1px solid #334155",
  padding: 16,
  borderRadius: 10,
};

const dangerBtn = {
  marginTop: 12,
  background: "#7f1d1d",
  color: "#fca5a5",
  border: 0,
  padding: "6px 10px",
  borderRadius: 6,
  cursor: "pointer",
};

const searchStyle = {
  width: "100%",
  padding: 10,
  borderRadius: 8,
  background: "#0f172a",
  border: "1px solid #334155",
  color: "#f1f5f9",
  boxSizing: "border-box",
};