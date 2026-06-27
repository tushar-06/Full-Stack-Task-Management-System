# TaskStream // Full Stack Task Management System

TaskStream is a production-ready, beautiful, and interactive Task Management Web Application. Built on top of a robust Java Spring Boot REST API, PostgreSQL database storage, and a premium React + Vite frontend user interface, it provides developers and teams with full dashboard overview metrics, inline status management, tasks filtration, sorting, and dynamic search capabilities.

## Features

- **Dynamic Stats Dashboard**: Real-time counters showing Total, Pending, In Progress, and Completed tasks, plus an interactive progress radial tracker.
- **Search & Filters**: Live, instantaneous searching by title or assignee combined with status and priority filtration.
- **Task Listing**: Fully responsive grid table showcasing all task fields with column sorting by Due Date.
- **Create & Edit Modules**: Dedicated forms with comprehensive validation mechanisms (min-length descriptions, mandatory checks, and due-date constraints).
- **Inline Operations**: Fast task status switching directly within the registry table.
- **Confirmation Flow**: Custom clean modal prompts before performing permanent deletions.
- **Double-Level Validation**: Combined client-side UI error warnings and server-side Spring Bean validation constraints.
- **Dark Mode Support**: Seamless HSL variable-based light/dark theme switcher with a dark-first luxury aesthetic.

---

## Technology Stack

### Frontend
- **Framework**: React.js (ES6, Functional Components, Hooks)
- **Tooling**: Vite (Dev Server & Fast Bundler)
- **HTTP Client**: Axios (Proxy configuration to Backend)
- **Icons**: Lucide React
- **Styling**: Premium Custom Vanilla CSS (Glassmorphic design, custom variables, and responsive tables)

### Backend
- **Framework**: Java Spring Boot 3
- **Data Layers**: Spring Data JPA, Hibernate ORM
- **Database**: PostgreSQL
- **Build Tool**: Maven
- **Validation**: Spring Validation Starter (Bean Validation annotations, `@Valid`)
- **Exception Handling**: Centralized controller advice (`@ControllerAdvice`) mapping to customized exception details

---

## Installation & Setup

### Database Setup
1. Launch your local PostgreSQL database server.
2. Create a new database named `taskdb`:
   ```sql
   CREATE DATABASE taskdb;
   ```
3. (Optional) Run the database initializer file located at `task-management-backend/src/main/resources/schema.sql` to populate initial structures and demo records:
   ```bash
   psql -U postgres -d taskdb -f task-management-backend/src/main/resources/schema.sql
   ```

### Backend Setup
1. Navigate to the backend project folder:
   ```bash
   cd task-management-backend
   ```
2. Verify or update the database credentials in `src/main/resources/application.properties` if your PostgreSQL username or password differs from the default `postgres`/`postgres`.
3. Build the project using Maven wrapper:
   ```bash
   mvn clean install
   ```
4. Run the Spring Boot application:
   ```bash
   mvn spring-boot:run
   ```
   The backend API will start on `http://localhost:8080`.

### Frontend Setup
1. Navigate to the frontend project folder:
   ```bash
   cd task-management-frontend
   ```
2. Install npm packages:
   ```bash
   npm install
   ```
3. Run the local development server:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:3000`.

---

## API Documentation

The REST server publishes the following endpoints:

| Method | Endpoint | Description | Query Parameters |
|:---|:---|:---|:---|
| **POST** | `/api/tasks` | Create a new task | None |
| **GET** | `/api/tasks` | Retrieve all tasks / Filter dynamically | `title`, `assignedTo`, `status`, `priority` |
| **GET** | `/api/tasks/{id}` | Get a specific task by its ID | None |
| **PUT** | `/api/tasks/{id}` | Update task details by ID | None |
| **DELETE** | `/api/tasks/{id}` | Permanently delete task by ID | None |
| **GET** | `/api/tasks/search` | Search tasks by title or assignee | `title`, `assignedTo` |
| **GET** | `/api/tasks/filter` | Filter tasks by status and priority | `status`, `priority` |

---

## Future Enhancements
- **JWT Auth**: User login, register, and JWT stateless authorization layers.
- **Team Assignment**: Multiple user assignment options per task.
- **Email Notifications**: Automatic email updates when tasks are due or updated.
- **Activity Log**: Event auditing trail detailing who made changes to task entities.
