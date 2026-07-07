# Task Manager Web App

A full-stack Task Manager web application with a clean UI, built-in REST API, and AI-powered task suggestions.

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` directory with the following variables (example):
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   GEMINI_API_KEY=your_gemini_api_key
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `frontend` directory with your backend URL:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Tech Stack Choices

- **Frontend:** React, Vite, Tailwind CSS (chosen for fast setup, efficient component building, and responsive styling). `@dnd-kit` is used for smooth drag-and-drop features, and `framer-motion` for micro-animations.
- **Backend:** Node.js, Express (chosen for building a lightweight, non-blocking REST API).
- **Database:** MongoDB with Mongoose (chosen for its flexible schema and seamless integration with Node.js).

## AI Tools & Resources

- **AI API:** Google Gemini API (`@google/generative-ai`). It powers the "AI Suggest" feature which generates proper descriptions and priority levels based on a rough task title. The API integration runs strictly on the backend to keep the API key secure.

## Future Improvements

- **Analytics Dashboard:** With more time, I would improve the app by adding an analytics graph comparing how many tasks are completed versus how many were promised each week. It would include day-wise task tracking and allow users to analyze their progress per week with a dedicated graph analytics page.
