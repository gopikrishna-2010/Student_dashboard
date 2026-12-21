# Student Management Dashboard

A responsive React application for managing student records. It includes a dashboard, searchable student directory, student registration form, individual student details, and an About page.

## Technologies
- React 18
- Vite
- React Router DOM
- JavaScript (ES6+)
- CSS
- Browser Local Storage

## Features
- Dashboard cards for total students, active students, and courses.
- Recently added students.
- Search students by name.
- View an individual student's details using a dynamic route (`/students/:id`).
- Add students with form validation.
- Store student records in Local Storage so they remain after a browser refresh.
- Responsive sidebar navigation and layouts.
- Custom 404 page.

## Folder structure
```text
src/
├── assets/
├── components/
│   ├── common/
│   │   ├── Button.jsx
│   │   ├── EmptyState.jsx
│   │   ├── FormField.jsx
│   │   ├── PageHeader.jsx
│   │   └── StatCard.jsx
│   └── layout/
│       ├── AppLayout.jsx
│       ├── Navbar.jsx
│       ├── Sidebar.jsx
│       └── Footer.jsx
├── context/
│   └── StudentContext.jsx
├── hooks/
│   └── useStudents.js
├── pages/
│   ├── Home.jsx
│   ├── Dashboard.jsx
│   ├── Students.jsx
│   ├── AddStudent.jsx
│   ├── StudentDetails.jsx
│   ├── About.jsx
│   └── NotFound.jsx
├── services/
│   └── studentService.js
├── styles/
│   └── global.css
├── utils/
│   ├── formatDate.js
│   └── validation.js
├── App.jsx
└── main.jsx
```

## Installation
Make sure Node.js (LTS) and npm are installed.

```bash
npm install
npm run dev
```

Open the local URL printed in the terminal (usually `http://localhost:5173`).

## Production build
```bash
npm run build
npm run preview
```

## Main routes
| Route | Page |
|---|---|
| `/` | Home |
| `/dashboard` | Dashboard |
| `/students` | Students |
| `/add-student` | Add Student |
| `/students/:id` | Student Details |
| `/about` | About |
| Any unknown route | Not Found |

## Data storage
The project starts with sample student records. New students are saved in browser Local Storage under the key `student-management-data`. This is a frontend-only assignment; no backend or database is required.

## Screenshots
Add your own screenshots after running the application:
- `docs/screenshots/home.png`
- `docs/screenshots/dashboard.png`
- `docs/screenshots/students.png`

## Live deployment
Add your deployment URL here after publishing the project (for example, using Vercel or Netlify).
