import React from "react";
import { Routes, Route } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import ProjectDetail from "../pages/ProjectDetail";
import CreateProject from "../pages/CreateProject";
import Engineers from "../pages/Engineers";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/projects/new" element={<CreateProject />} />
      <Route path="/projects/:id" element={<ProjectDetail />} />
      <Route path="/engineers" element={<Engineers />} />
    </Routes>
  );
}