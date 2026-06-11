import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === "admin" && password === "123") {
      localStorage.setItem("auth", "true");
      onLogin();
      navigate("/");
    } else {
      setError("Invalid username or password.");
    }
  };

  return (
    <div style={wrap}>
      <div style={card}>
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>⬡</div>
          <h1 style={{ color: "#f1f5f9", margin: 0, fontSize: "1.4rem", fontWeight: 700, letterSpacing: "0.05em" }}>
            CITIBANK PM
          </h1>
          <p style={{ color: "#475569", margin: "0.4rem 0 0", fontSize: "0.85rem" }}>
            Sign in to your account
          </p>
        </div>

        {error && (
          <div style={{ background: "#fee2e2", color: "#b91c1c", padding: "0.75rem 1rem", borderRadius: "8px", fontSize: "0.875rem", marginBottom: "1rem" }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div style={fieldWrap}>
            <label style={label}>Username</label>
            <input
              value={username}
              onChange={e => setUsername(e.target.value)}
              placeholder="admin"
              required
              style={inp}
            />
          </div>
          <div style={fieldWrap}>
            <label style={label}>Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••"
              required
              style={inp}
            />
          </div>
          <button type="submit" style={btn}>Sign In</button>
        </form>
      </div>
    </div>
  );
}

const wrap = {
  minHeight: "100vh",
  background: "#0f172a",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontFamily: "'Inter', 'Segoe UI', sans-serif",
};
const card = {
  background: "#1e293b",
  border: "1px solid #334155",
  borderRadius: "14px",
  padding: "2.5rem 2rem",
  width: "100%",
  maxWidth: "380px",
};
const fieldWrap = { display: "flex", flexDirection: "column", gap: "0.4rem" };
const label = { color: "#94a3b8", fontSize: "0.78rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" };
const inp = {
  background: "#0f172a", border: "1px solid #334155", color: "#f1f5f9",
  padding: "0.65rem 0.9rem", borderRadius: "8px", fontSize: "0.9rem",
};
const btn = {
  background: "#2563eb", color: "#fff", border: "none",
  padding: "0.75rem", borderRadius: "8px", fontWeight: 700,
  fontSize: "1rem", cursor: "pointer", marginTop: "0.25rem",
};