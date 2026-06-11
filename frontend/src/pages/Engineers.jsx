import React from "react";
import { useState, useEffect } from "react";
import { getEngineers, createEngineer, getEngineerDeliverables } from "../api/engineers.api";

export default function Engineers() {
  const [engineers, setEngineers] = useState([]);
  const [deliverableMap, setDeliverableMap] = useState({});
  const [name, setName] = useState("");
  const [employees, setEmployees] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchTeams = async () => {
    const res = await getEngineers();
    setEngineers(res.data);
    setLoading(false);

    const map = {};
    await Promise.all(
      res.data.map(async (e) => {
        try {
          const r = await getEngineerDeliverables(e.id);
          map[e.id] = r.data;
        } catch {
          map[e.id] = [];
        }
      })
    );

    setDeliverableMap(map);
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();

    await createEngineer({
      name,
      capacity: employees ? Number(employees) : null,
    });

    setName("");
    setEmployees("");
    fetchTeams();
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h1 style={{ color: "#f1f5f9", marginBottom: "1.5rem", fontSize: "1.5rem", fontWeight: 700 }}>
        Teams
      </h1>

      <form
        onSubmit={handleAdd}
        style={{
          display: "flex",
          gap: "0.75rem",
          marginBottom: "2rem",
          flexWrap: "wrap",
        }}
      >
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Team Name *"
          required
          style={inp}
        />

        <input
          value={employees}
          onChange={(e) => setEmployees(e.target.value)}
          type="number"
          placeholder="Employees"
          style={{ ...inp, maxWidth: "150px" }}
        />

        <button
          type="submit"
          style={{
            background: "#2563eb",
            color: "#fff",
            border: "none",
            padding: "0.65rem 1.25rem",
            borderRadius: "8px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          + Add Team
        </button>
      </form>

      {loading && <p style={{ color: "#64748b" }}>Loading…</p>}

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {engineers.map((e) => (
          <div
            key={e.id}
            style={{
              background: "#1e293b",
              border: "1px solid #334155",
              borderRadius: "10px",
              padding: "1.25rem",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
              <span style={{ color: "#f1f5f9", fontWeight: 600 }}>{e.name}</span>

              {e.capacity && (
                <span style={{ color: "#64748b", fontSize: "0.8rem" }}>
                  Employees: {e.capacity}
                </span>
              )}
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {(deliverableMap[e.id] || []).length === 0 ? (
                <span style={{ color: "#475569", fontSize: "0.8rem" }}>
                  No deliverables assigned
                </span>
              ) : (
                (deliverableMap[e.id] || []).map((d) => (
                  <span
                    key={d.id}
                    style={{
                      background: "#0f172a",
                      border: "1px solid #334155",
                      color: "#94a3b8",
                      padding: "0.2rem 0.6rem",
                      borderRadius: "6px",
                      fontSize: "0.8rem",
                    }}
                  >
                    {d.title}
                  </span>
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const inp = {
  background: "#1e293b",
  border: "1px solid #334155",
  color: "#f1f5f9",
  padding: "0.65rem 0.9rem",
  borderRadius: "8px",
  fontSize: "0.875rem",
  flex: 1,
  minWidth: "180px",
};