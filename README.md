# Score Normalization System

A professional implementation for normalizing scores across different test difficulties using a FastAPI backend and a React (.jsx) frontend.

## Installation & Setup

### 1. Backend (FastAPI)
1. Go to `/backend`.
2. Install dependencies: `pip install -r requirements.txt`.
3. Start server: `uvicorn main:app --reload`.
   - API will run at: `http://127.0.0.1:8000`.

### 2. Frontend (React)
1. Go to `/frontend`.
2. Install Node packages: `npm install`.
3. Start Vite: `npm run dev`.
   - UI will run at: `http://localhost:5173`.

## Features
- **Z-Score Calculation**: Silently handles difficulty variance.
- **CORS Enabled**: Backend is configured to safely accept requests from the React dev server.
- **Edge Case Safety**: Handles empty inputs, non-numeric values, and zero-variance datasets (where all scores are identical).
- **Responsive UI**: Built with Tailwind CSS for clean presentation on mobile and desktop.
-