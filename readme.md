# 💼 RecruitX

A full-stack job recruitment platform that connects job seekers and recruiters through job discovery, applications, recruitment workflows, and profile management.

RecruitX provides separate experiences for job seekers and recruiters, with a React frontend and a Node.js/Express backend connected to MongoDB.

---

## 🚀 Features

### 🔐 Authentication & Authorization

- User registration and login
- JWT-based authentication
- HTTP-only cookie-based authentication
- Role-based access control
- Separate Job Seeker and Recruiter workflows
- Protected API routes
- Secure password handling

### 👤 User Management

- User profile management
- Job seeker profile
- Recruiter profile
- Authentication state management
- Protected user-specific operations

### 💼 Job Management

- Recruiters can create jobs
- Edit existing job postings
- Manage posted jobs
- Job seekers can browse available jobs
- Search jobs using keywords
- Filter jobs by location
- Filter by job type
- Filter by skills

### 📄 Resume Management

- Resume upload for job applications
- Cloud-based resume storage using Cloudinary
- Resume URL management
- Support for recruiter access to applicant resumes

### 📨 Application Management

- Job seekers can apply for jobs
- Prevent duplicate applications for the same job
- Recruiters can view applications
- Application status tracking
- Application workflow:
  - APPLIED
  - SHORTLISTED
  - REJECTED
  - HIRED

---

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| Frontend | React.js |
| Build Tool | Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JWT |
| Password Hashing | bcrypt |
| File Storage | Cloudinary |
| API Communication | REST APIs |
| Development Tools | Git, GitHub, VS Code, Postman |

---

## 🏗️ Project Architecture

```text
RecruitX/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── context/
│   │   └── ...
│   │
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   └── server.js
│
└── .gitignore
```

---

## 🔄 Application Flow

```text
                    RecruitX
                       │
              ┌────────┴────────┐
              │                 │
         Job Seeker          Recruiter
              │                 │
       Browse Jobs          Create Jobs
              │                 │
        Search/Filter        Manage Jobs
              │                 │
        Apply for Job      View Applications
              │                 │
        Upload Resume     Update Application
              │                 │
              └────────┬────────┘
                       │
                    MongoDB
                       │
                  Cloudinary
                 Resume Storage
```

---

## 🔐 Authentication Flow

```text
User
  ↓
Register / Login
  ↓
Password Verification
  ↓
JWT Generation
  ↓
HTTP-Only Cookie
  ↓
Protected API Request
  ↓
Authentication Middleware
  ↓
Role Verification
  ↓
Authorized Resource
```

---

## 📨 Application Workflow

```text
Job Seeker
    │
    ↓
Browse Job
    │
    ↓
View Job Details
    │
    ↓
Apply
    │
    ├── Resume Upload
    │
    ↓
Application Created
    │
    ↓
APPLIED
    │
    ↓
Recruiter Reviews Application
    │
    ├── SHORTLISTED
    ├── REJECTED
    └── HIRED
```

---

## ♻️ Duplicate Application Prevention

RecruitX prevents a user from applying to the same job multiple times.

```text
Applicant + Job
       ↓
Check Existing Application
       ↓
Already Exists?
   ↙           ↘
 YES            NO
  ↓              ↓
Reject       Create Application
```

The application data uses a unique applicant/job combination to enforce this constraint at the database level.

---

## 📡 REST API Structure

```text
/api/auth
/api/users
/api/jobs
/api/application
```

### Authentication

```text
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout
```

### Users

```text
GET    /api/users/...
PUT    /api/users/...
```

### Jobs

```text
GET    /api/jobs
POST   /api/jobs
PUT    /api/jobs/:id
DELETE /api/jobs/:id
```

### Applications

```text
POST   /api/application/...
GET    /api/application/...
PUT    /api/application/...
```

---

## 📁 Backend Responsibilities

```text
Authentication
      ↓
User Management
      ↓
Job Management
      ↓
Application Management
      ↓
Resume Storage
      ↓
Database Operations
```

The backend follows a modular structure separating routes, controllers, middleware, models, and configuration.

---

## 🎨 Frontend

The frontend is built with React and Vite and provides separate interfaces for job seekers and recruiters.

### Job Seeker

- Browse available jobs
- Search and filter jobs
- View job details
- Apply for jobs
- Upload resume
- Track applications
- Manage profile

### Recruiter

- Create job postings
- Edit job postings
- Manage jobs
- View applicants
- Review applications
- Update application status

---

## ☁️ File Storage

RecruitX uses Cloudinary for resume storage.

```text
Resume
   ↓
Frontend Upload
   ↓
Backend API
   ↓
Cloudinary
   ↓
Resume URL
   ↓
MongoDB
```

The application stores the resume reference rather than keeping the uploaded file directly inside MongoDB.

---

## ⚙️ Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB or MongoDB Atlas
- Cloudinary account

### Clone Repository

```bash
git clone https://github.com/Sarthak-s-web/RecruitX.git

cd RecruitX
```

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The Vite development server runs on the frontend while the Express server handles the backend API.

---

## 🔒 Security

RecruitX includes several security-oriented mechanisms:

- JWT-based authentication
- HTTP-only cookies
- Password hashing with bcrypt
- Protected API routes
- Role-based authorization
- Credential-aware CORS configuration
- Database-level duplicate application prevention



