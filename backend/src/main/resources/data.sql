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

INSERT INTO project (
    name,
    description,
    budget,
    estimated_hours,
    actual_hours,
    priority,
    rag_status,
    start_date,
    end_date
)
VALUES (
    'Core Banking Platform',
    'Main banking system rewrite',
    100000,
    1200,
    0,
    'HIGH',
    'GREEN',
    '2026-01-01',
    '2026-12-31'
);



-- =========================
-- DELIVERABLES
-- =========================

INSERT INTO deliverable (
    title,
    description,
    budget,
    cost,
    completed,
    rag_status,
    due_date,
    project_id,
    engineer_id
)
VALUES (
    'API Gateway',
    'Routing layer',
    10000,
    2500,
    false,
    'GREEN',
    '2026-07-01',
    1,
    1
);

INSERT INTO deliverable (
    title,
    description,
    budget,
    cost,
    completed,
    rag_status,
    due_date,
    project_id,
    engineer_id
)
VALUES (
    'Auth Service',
    'Authentication service',
    8000,
    2000,
    false,
    'AMBER',
    '2026-06-20',
    1,
    2
);



-- =========================
-- DEPENDENCIES
-- =========================

INSERT INTO deliverable_dependency (
    deliverable_id,
    depends_on_id
)
VALUES (
    2,
    1
);