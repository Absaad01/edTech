# As-Siddeeq Software

Production-ready bilingual ed-tech platform scaffold with Next.js frontend and Express + MongoDB backend.

## Highlights
- English + Hausa localization via JSON dictionaries
- Dark/light mode with system preference and manual toggle
- JWT authentication with role-based access (admin/student)
- Course management and admin analytics endpoints
- Performance-friendly frontend patterns (SSR, lazy iframe, optimized images)
- Modular API-first backend architecture ready for migration to Java Spring Boot

## Structure

```
frontend/
  app/
  components/
  contexts/
  hooks/
  i18n/
  services/
backend/
  src/
    routes/
    controllers/
    models/
    middleware/
    services/
```

## Run

```bash
npm install
npm run dev
```

Set backend environment variables in `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/assiddeeq
JWT_SECRET=change-me
```
