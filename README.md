# Task Manager Frontend

React + Vite + Tailwind frontend for the Task Manager backend.

## Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Set your backend API base URL in `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Expected backend routes:

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/tasks`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`
- `PUT /api/tasks/reorder`
- `POST /api/ai/suggest`
