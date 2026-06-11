import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar({ onLogout }) {
  const location = useLocation();

  const links = [
    { to: "/", label: "Dashboard" },
    { to: "/engineers", label: "Teams" },
    { to: "/projects/new", label: "+ New Project" },
  ];

  return (
    <nav style={{
      background: "#0f172a",
      padding: "0 2rem",
      height: "60px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      borderBottom: "2px solid #1e3a5f",
      position: "sticky",
      top: 0,
      zIndex: 100,
    }}>
      <Link to="/" style={{ color: "#60a5fa", fontWeight: 700, fontSize: "1.1rem", textDecoration: "none", letterSpacing: "0.05em" }}>
        ⬡ CITIBANK PM
      </Link>

      <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            style={{
              color: location.pathname === l.to ? "#60a5fa" : "#94a3b8",
              textDecoration: "none",
              fontWeight: 500,
              fontSize: "0.9rem",
              padding: "0.25rem 0.75rem",
              borderRadius: "6px",
              background: location.pathname === l.to ? "rgba(96,165,250,0.1)" : "transparent",
              transition: "all 0.15s",
            }}
          >
            {l.label}
          </Link>
        ))}
        <button
          onClick={onLogout}
          style={{
            background: "transparent",
            border: "1px solid #334155",
            color: "#94a3b8",
            padding: "0.25rem 0.75rem",
            borderRadius: "6px",
            fontSize: "0.85rem",
            cursor: "pointer",
          }}
        >
          Sign out
        </button>
      </div>
    </nav>
  );
}