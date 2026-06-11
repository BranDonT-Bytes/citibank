-- =========================
-- ENGINEERS
-- =========================
INSERT INTO engineer (name, capacity)
VALUES ('John Doe', 10);

INSERT INTO engineer (name, capacity)
VALUES ('Jason Doe', 10);


-- =========================
-- PROJECTS
-- =========================
INSERT INTO project (name, description)
VALUES ('Core Banking Platform', 'Main banking system rewrite');


-- =========================
-- DELIVERABLES
-- =========================
INSERT INTO deliverable (title, description, budget, cost, completed, project_id, engineer_id)
VALUES ('API Gateway', 'Routing layer', 10000, 2500, false, 1, 1);

INSERT INTO deliverable (title, description, budget, cost, completed, project_id, engineer_id)
VALUES ('Auth Service', 'Authentication service', 8000, 2000, false, 1, 1);


-- =========================
-- DEPENDENCIES (DISABLED FOR NOW)
-- =========================
-- Removed because deliverable IDs are auto-generated and not stable
-- Add via application logic later if needed