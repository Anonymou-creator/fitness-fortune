# Fitness Fortune Backend

A fully-featured Express.js backend API for the Fitness Fortune gym management system, with SQLite database and complete data models for programs, trainers, membership plans, and more.

## Features

✅ **Complete RESTful API** - All endpoints for programs, trainers, memberships, facilities, gallery, transformations, testimonials, and FAQs  
✅ **SQLite Database** - Lightweight, file-based database with proper schema and relationships  
✅ **Form Submissions** - Trial form and contact form endpoints with automatic reference ID generation  
✅ **CORS Enabled** - Ready for frontend consumption  
✅ **TypeScript** - Fully typed for better development experience  
✅ **Hot Reload** - Development mode with automatic restart on file changes  

## Prerequisites

- Node.js 18+ 
- npm 9+

## Installation

```bash
cd backend
npm install
```

## Database Setup

The database is automatically initialized on first run. To seed it with demo data:

```bash
npm run db:seed
```

This creates a SQLite database file (`fitness-fortune.db`) and populates it with:
- 9 training programs
- 6 trainer profiles  
- 3 membership plans
- 8 facilities
- 3 transformations
- 5 testimonials
- 4 stats
- 9 FAQ items

## Running the Server

### Development Mode
```bash
npm run dev
```

The server will start on `http://localhost:3001` with hot reload enabled.

### Production Mode
```bash
npm run build
npm start
```

## API Endpoints

### Programs
- `GET /api/programs` - Get all programs
- `GET /api/programs/:slug` - Get program by slug

### Trainers
- `GET /api/trainers` - Get all trainers
- `GET /api/trainers/:slug` - Get trainer by slug

### Memberships
- `GET /api/memberships` - Get all membership plans

### Facilities
- `GET /api/facilities` - Get all facilities

### Gallery
- `GET /api/gallery` - Get all gallery images
- `POST /api/gallery` - Upload new gallery image

### Transformations
- `GET /api/transformations` - Get all transformations
- `POST /api/transformations` - Add new transformation

### Testimonials
- `GET /api/testimonials` - Get all testimonials
- `POST /api/testimonials` - Add new testimonial

### Stats
- `GET /api/stats` - Get gym statistics

### FAQ
- `GET /api/faq` - Get all FAQs
- `GET /api/faq/:category` - Get FAQs by category

### Forms
- `POST /api/trial-form` - Submit free trial form
- `POST /api/contact-form` - Submit contact form

### Health
- `GET /api/health` - Server health check

## Environment Variables

Create a `.env` file:

```env
PORT=3001
NODE_ENV=development
```

## Database Schema

The SQLite database includes tables for:
- `programs` - Training programs with descriptions and benefits
- `trainers` - Trainer profiles with certifications and specializations
- `membership_plans` - Membership options with features
- `facilities` - Gym facilities and equipment
- `gallery_images` - Categorized gym photos
- `transformations` - Member transformation stories
- `testimonials` - Member reviews and ratings
- `stats` - Key metrics for the gym
- `trial_forms` - Free trial form submissions
- `contact_forms` - Contact inquiries
- `faq` - Frequently asked questions

## Development Notes

- Database file is stored at `../fitness-fortune.db` (in the project root)
- All JSON arrays and objects in the database are stored as serialized JSON strings
- Form submissions are logged to console in development mode
- CORS is enabled for all origins by default (can be restricted in production)

## Connecting the Frontend

The frontend (React/Vite) is pre-configured to connect to this backend:

1. Set `VITE_API_URL=http://localhost:3001/api` in the frontend `.env.local`
2. Ensure the backend is running before starting the frontend
3. The frontend's `mockApi.ts` has been replaced with real API calls

## Troubleshooting

**"Cannot find module 'sqlite3'"**
- Run `npm install` again or delete `node_modules` and reinstall

**Database is locked**
- Close any other processes accessing the database
- Delete `fitness-fortune.db` to start fresh

**CORS errors**
- Ensure the backend is running on the correct port
- Check `VITE_API_URL` matches the backend URL

**Port already in use**
- Change `PORT` in `.env` or kill the process using port 3001

## Next Steps

To make this production-ready:
1. Add authentication/authorization
2. Set up environment-specific configurations
3. Add request validation and rate limiting
4. Implement proper error handling and logging
5. Add database migrations
6. Set up automated backups
7. Deploy to a hosting service (Heroku, Railway, Fly.io, etc.)

## License

Part of Fitness Fortune project
