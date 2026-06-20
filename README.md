# Online Examination System

A modern full-stack examination platform for students and administrators. This repository was upgraded from the original Java/JDBC console application while preserving the original code and Git history.

## Application Features

### Student

- Secure email and password login
- View published exams
- Take timed MCQ exams in the browser
- Submit answers for automatic scoring
- View saved scores and previous attempts

### Administrator

- Secure role-based login
- View dashboard metrics
- Create student accounts
- Create draft exams
- Add MCQ questions and correct answers
- Publish or unpublish exams
- View all student results

## Tech Stack

### Frontend

- React
- Vite
- Tailwind CSS
- React Router
- Lucide icons

### Backend

- Node.js
- Express.js
- JWT authentication
- bcrypt password hashing
- MySQL with `mysql2`

### Deployment

- Vercel for the React frontend
- Render for the Express API
- Railway for MySQL

## Project Structure

```text
.
|-- frontend/
|   |-- src/
|   |   |-- api/
|   |   |-- components/
|   |   |-- context/
|   |   `-- pages/
|   |-- .env.example
|   |-- package.json
|   |-- tailwind.config.js
|   |-- vercel.json
|   `-- vite.config.js
|-- backend/
|   |-- scripts/
|   |-- src/
|   |   |-- config/
|   |   |-- middleware/
|   |   |-- routes/
|   |   `-- utils/
|   |-- .env.example
|   `-- package.json
|-- database/
|   `-- schema.sql
|-- archive/
|   `-- java-desktop/
|       |-- src/
|       |-- database/
|       `-- README.md
|-- DEPLOYMENT.md
|-- render.yaml
`-- README.md
```

The original Java desktop application is stored in `archive/java-desktop/`. It was moved rather than deleted so the implementation and repository history remain available.

## Local Development

### Prerequisites

- Node.js 20 or newer
- npm
- MySQL 8 or newer

### 1. Database

Create a database and import the schema:

```bash
mysql -u root -p online_examination < database/schema.sql
```

### 2. Backend

```bash
cd backend
copy .env.example .env
npm install
npm run seed
npm run dev
```

Update `.env` with your MySQL credentials and a strong `JWT_SECRET`.

API:

```text
http://localhost:5000
```

Health check:

```text
http://localhost:5000/api/health
```

### 3. Frontend

Open a second terminal:

```bash
cd frontend
copy .env.example .env
npm install
npm run dev
```

Frontend:

```text
http://localhost:5173
```

## Demo Accounts

Created by `npm run seed`:

```text
Admin
Email: admin@example.com
Password: Admin@123

Student
Email: student@example.com
Password: Student@123
```

## API Overview

```text
POST   /api/auth/login
GET    /api/auth/me

GET    /api/student/exams
GET    /api/student/exams/:examId
POST   /api/student/exams/:examId/submit
GET    /api/student/results

GET    /api/admin/dashboard
GET    /api/admin/students
POST   /api/admin/students
GET    /api/admin/exams
POST   /api/admin/exams
PATCH  /api/admin/exams/:examId/status
POST   /api/admin/exams/:examId/questions
GET    /api/admin/results
```

## Security

- Passwords are hashed with bcrypt before storage.
- Protected API routes require JWT bearer tokens.
- Admin and student access is enforced by role middleware.
- Correct answers are not returned before exam submission.
- SQL queries use parameterized statements.

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for the Railway, Render, and Vercel deployment guide.

## Archived Java Application

The original console implementation remains at:

```text
archive/java-desktop/
```

Its source files, SQL schema, and documentation remain unchanged apart from the archived location.

## Author

Syed Aqdas Imam  
Computer Science Engineering Student  
Cambridge Institute of Technology, Bangalore
