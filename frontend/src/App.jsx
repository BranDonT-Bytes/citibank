import React from "react";
import { BrowserRouter } from "react-router-dom";
import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";

export default function App() {
  return (
    <BrowserRouter>
      <div
        style={{
          minHeight: "100vh",
          background: "#0f172a",
          fontFamily: "'Inter', 'Segoe UI', sans-serif",
        }}
      >
        <Navbar />
        <AppRoutes />
      </div>
    </BrowserRouter>
  );
}