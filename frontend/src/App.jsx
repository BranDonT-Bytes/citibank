import React, { useState } from "react";
import { BrowserRouter } from "react-router-dom";
import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";
import Login from "./pages/Login";

export default function App() {
  const [authed, setAuthed] = useState(() => localStorage.getItem("auth") === "true");

  if (!authed) {
    return (
      <BrowserRouter>
        <Login onLogin={() => setAuthed(true)} />
      </BrowserRouter>
    );
  }

  return (
    <BrowserRouter>
      <div style={{ minHeight: "100vh", background: "#0f172a", fontFamily: "'Inter', 'Segoe UI', sans-serif" }}>
        <Navbar onLogout={() => { localStorage.removeItem("auth"); setAuthed(false); }} />
        <AppRoutes />
      </div>
    </BrowserRouter>
  );
}