import React from "react";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getProjects, createProject } from "../api/projects.api";

const RAG_OPTIONS = ["GREEN", "AMBER", "RED"];

export default function CreateProject() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", description: "", budget: "", startDate: "", endDate: "", ragStatus: "AMBER" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return; // HARD BLOCK

    setLoading(true);
    setError(null);

    try {
        const payload = {
        name: form.name.trim(),
        description: form.description?.trim() || "",
        budget: form.budget ? Number(form.budget) : null,
        startDate: form.startDate ? form.startDate : null,
        endDate: form.endDate ? form.endDate : null,
        ragStatus: form.ragStatus || "AMBER",
        };

        const res = await createProject(payload);
        await getProjects(); // IMPORTANT

        if (!res?.data?.id) throw new Error("No project ID returned");

        navigate(`/projects/${res.data.id}`);
    } catch (err) {
        console.error(err);
        setError("Failed to create project");
    } finally {
        setLoading(false);
    }
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "600px", margin: "0 auto" }}>
      <Link to="/" style={{ color: "#60a5fa", textDecoration: "none", fontSize: "0.875rem" }}>← Back</Link>
      <h1 style={{ color: "#f1f5f9", margin: "1rem 0", fontSize: "1.5rem", fontWeight: 700 }}>New Project</h1>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem", background: "#1e293b", padding: "1.75rem", borderRadius: "12px", border: "1px solid #334155" }}>
        {error && <div style={{ background: "#fee2e2", color: "#b91c1c", padding: "0.75rem 1rem", borderRadius: "8px", fontSize: "0.875rem" }}>{error}</div>}

        <Field label="Project Name *">
          <input name="name" value={form.name} onChange={handleChange} required placeholder="e.g. Core Banking Platform" style={inp} />
        </Field>

        <Field label="Description">
          <textarea name="description" value={form.description} onChange={handleChange} rows={3} placeholder="Brief description of the project…" style={{ ...inp, resize: "vertical" }} />
        </Field>

        <Field label="Budget ($)">
          <input name="budget" type="number" value={form.budget} onChange={handleChange} placeholder="100000" style={inp} />
        </Field>

        <div style={{ display: "flex", gap: "1rem" }}>
          <Field label="Start Date" style={{ flex: 1 }}>
            <input name="startDate" type="date" value={form.startDate} onChange={handleChange} style={inp} />
          </Field>
          <Field label="End Date" style={{ flex: 1 }}>
            <input name="endDate" type="date" value={form.endDate} onChange={handleChange} style={inp} />
          </Field>
        </div>

        <Field label="RAG Status">
          <select name="ragStatus" value={form.ragStatus} onChange={handleChange} style={inp}>
            {RAG_OPTIONS.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
        </Field>

        <button type="submit" disabled={loading} style={{
          background: "#2563eb", color: "#fff", border: "none",
          padding: "0.75rem", borderRadius: "8px", fontWeight: 700, fontSize: "1rem", cursor: "pointer", marginTop: "0.5rem",
        }}>
          {loading ? "Creating…" : "Create Project"}
        </button>
      </form>
    </div>
  );
}

function Field({ label, children, style }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", ...style }}>
      <label style={{ color: "#94a3b8", fontSize: "0.8rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</label>
      {children}
    </div>
  );
}

const inp = {
  background: "#0f172a", border: "1px solid #334155", color: "#f1f5f9",
  padding: "0.65rem 0.9rem", borderRadius: "8px", fontSize: "0.9rem",
  width: "100%", boxSizing: "border-box",
};