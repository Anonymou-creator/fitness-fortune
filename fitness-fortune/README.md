# FITNESS FORTUNE Saharanpur — Full Stack Application

A premium, dark-themed fitness website built with React + TypeScript + Vite + Tailwind CSS v4,
React Router, and Framer Motion. **Phase 2 with full backend** — real Express.js backend with SQLite
database and complete API endpoints replacing the mock data layer.

## Quick Start

### Backend (Required)

```bash
cd backend
npm install
npm run db:seed
npm run dev
```

Backend runs on `http://localhost:3001` with SQLite database automatically initialized.

### Frontend

In a new terminal:

```bash
cd fitness-fortune
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` and connects to the backend API.

## Full Setup Instructions

See [SETUP.md](./SETUP.md) for detailed installation and deployment instructions.

## Architecture

**Frontend** (`fitness-fortune/`)
- React + TypeScript + Vite
- Tailwind CSS v4 + Framer Motion
- React Router for navigation
- Real API calls via `src/services/mockApi.ts` (now uses real backend)

**Backend** (`backend/`)
- Express.js REST API
- SQLite database (file-based, no external DB needed)
- Automatic data seeding with demo content
- TypeScript with proper error handling
- CORS enabled for frontend consumption

**Data Flow:**
```
React Components → mockApi.ts → fetch() → Express Backend → SQLite Database
```

## What's Real vs. Placeholder

- **Real, verified:** business name, category, address, and opening hours
- **Placeholder (clearly marked):** phone number, email, social links, trainer names/bios, pricing, stories
- **Placeholder imagery:** stock photos from Unsplash (replace via image URLs in database)

## API Endpoints

See [backend/README.md](./backend/README.md) for complete API documentation.

Key endpoints:
- `GET /api/programs` - Training programs
- `GET /api/trainers` - Trainer profiles  
- `GET /api/memberships` - Membership plans
- `GET /api/facilities` - Gym facilities
- `POST /api/trial-form` - Free trial signups
- `POST /api/contact-form` - Contact inquiries

## Database

SQLite database with tables for:
- Programs, Trainers, Memberships, Facilities
- Gallery, Transformations, Testimonials
- FAQ, Form submissions, Stats

Auto-seeded with demo data on first run.

## Frontend Project Structure

```
fitness-fortune/src/
  components/   Reusable UI components
  pages/        Route pages (Home, Programs, Trainers, etc.)
  layouts/      Main layout wrapper
  services/     API service layer (now uses real backend)
  data/         Fallback data (used when backend unavailable)
  hooks/        useAsync for loading states
  types/        Shared TypeScript types
  styles/       Tailwind CSS
```

## Pages Included

Home · About · Programs (+ detail) · Trainers (+ detail) · Membership · Gallery (lightbox) ·
Transformations · Testimonials · Contact (form) · Free Trial (form) · 404 Page

## Environment Variables

**Frontend** (`.env.local`):
```env
VITE_API_URL=http://localhost:3001/api
```

**Backend** (`.env`):
```env
PORT=3001
NODE_ENV=development
```

## Production Deployment

The application is ready for production deployment:

- **Frontend:** Deploy to Vercel, Netlify, or any static hosting
- **Backend:** Deploy to Heroku, Railway, Fly.io, or any Node.js hosting
- **Database:** SQLite can be used for small-to-medium deployments, or migrate to PostgreSQL

See [SETUP.md](./SETUP.md) for deployment guides.

## Technology Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS 4, Framer Motion, React Router
- **Backend:** Express.js, SQLite, TypeScript, Node.js
- **Tooling:** npm, Git, GitHub

## License

Fitness Fortune © 2024
