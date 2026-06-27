-- PostgreSQL Schema for Task Management System

DROP TABLE IF EXISTS tasks;

CREATE TABLE tasks (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    assigned_to VARCHAR(255) NOT NULL,
    priority VARCHAR(50) NOT NULL,
    status VARCHAR(50) NOT NULL,
    due_date DATE NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

-- Insert Sample Data
INSERT INTO tasks (title, description, assigned_to, priority, status, due_date, created_at, updated_at)
VALUES 
('Design System Architecture', 'Create detailed system architecture and component design docs.', 'John Doe', 'High', 'In Progress', CURRENT_DATE + INTERVAL '5 days', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Setup Spring Boot Project', 'Initialize backend project and configure dependencies and folder structure.', 'Sarah Smith', 'High', 'Completed', CURRENT_DATE + INTERVAL '1 day', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Frontend Setup with Vite', 'Bootstrap React application with Vite, set up React Router and Axios structure.', 'Jane Miller', 'Medium', 'Pending', CURRENT_DATE + INTERVAL '3 days', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Integrate PostgreSQL database', 'Set up PostgreSQL schema and configure JPA entity mapping and credentials.', 'Mike Johnson', 'Medium', 'In Progress', CURRENT_DATE + INTERVAL '4 days', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Write REST Controller Unit Tests', 'Ensure 100% endpoint test coverage for tasks CRUD controllers.', 'Alex Brown', 'Low', 'Pending', CURRENT_DATE + INTERVAL '10 days', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);
