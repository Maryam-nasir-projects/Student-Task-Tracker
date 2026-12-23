# Student Task Tracker — Final Exam Project

**Student:** Maryam Nasir  
**Roll No:** 004  
**Option/Topic:** Option A — Student Task Tracker

## 1. Project Overview

Student Task Tracker is a full-stack web application that helps students organize and manage their academic tasks.

Students can create, view, update, delete, and track their tasks through a responsive interface.

## 2. Live Project Links

- **Frontend (Vercel):** https://student-task-tracker-rust.vercel.app/
- **Backend API (Vercel):** https://student-task-tracker-api-nu.vercel.app/
- **GitHub Repository:** https://github.com/Maryam-nasir-projects/Student-Task-Tracker

## 3. Technologies Used

- React.js
- Vite
- Node.js
- Express.js
- Supabase PostgreSQL
- REST API
- Git and GitHub
- Vercel

## 4. Main Features

1. Display all student tasks.
2. Add new tasks with input validation.
3. Edit existing tasks.
4. Delete tasks with confirmation.
5. Search and filter tasks.
6. Mark tasks as Done or Pending.
7. Display task statistics and pending task count.
8. Responsive user interface.

## 5. Database

**Database:** Supabase PostgreSQL

**Table:** tasks

The database stores task information such as:

- id
- title
- description
- priority
- dueDate
- status
- created_at

## 6. REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get one task |
| POST | /api/tasks | Create a new task |
| PATCH | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |
| GET | /api/health | Check API status |

## 7. Project Folder Structure

```text
Student-Task-Tracker/
│
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   ├── app.js
│   │   ├── db.js
│   │   ├── server.js
│   │   └── validate.js
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   └── index.css
│   ├── .env.example
│   └── package.json
│
├── supabase/
│   └── schema.sql
│
├── .gitignore
└── README.md
```

## 8. Run the Project Locally

### Backend

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` and add your Supabase credentials.

Start backend:

```bash
npm run dev
```

Backend health endpoint:

`http://localhost:3000/api/health`

### Frontend

Open a second terminal:

```bash
cd frontend
npm install
```

Create a `.env` file and configure:

```env
VITE_API_URL=http://localhost:3000
```

Start frontend:

```bash
npm run dev
```

Open:

`http://localhost:5173`

## 9. Deployment

Both frontend and backend are deployed on Vercel.

- Frontend deployment: Vercel
- Backend deployment: Vercel
- Database hosting: Supabase

Environment variables are configured in Vercel project settings.

## 10. Security

- `.env` files are excluded through `.gitignore`.
- Secret keys are stored in environment variables.
- `.env.example` files provide configuration templates.
- Server-side validation is implemented for API requests.

## 11. AI Tool Usage

**AI Tool:** ChatGPT (OpenAI)

ChatGPT was used for coding guidance, debugging, API development, and deployment assistance. The final project was tested through the live application and API.
