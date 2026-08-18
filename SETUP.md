# Fitness Fortune - Setup & Deployment Guide

Complete guide to setting up, developing, and deploying the Fitness Fortune application.

## Table of Contents

1. [Local Development](#local-development)
2. [Production Build](#production-build)
3. [Database Management](#database-management)
4. [Deployment Options](#deployment-options)
5. [Environment Configuration](#environment-configuration)
6. [Troubleshooting](#troubleshooting)

---

## Local Development

### Prerequisites

- Node.js 18 or higher
- npm 9 or higher
- Git

### Initial Setup

1. **Clone the repository:**
```bash
git clone https://github.com/Anonymou-creator/fitness-fortune.git
cd fitness-fortune
```

2. **Install backend dependencies:**
```bash
cd backend
npm install
```

3. **Seed the database:**
```bash
npm run db:seed
```

This creates `fitness-fortune.db` with all demo data.

4. **Start backend (in `backend` directory):**
```bash
npm run dev
```

Backend will run on http://localhost:3001

5. **In a new terminal, install frontend dependencies:**
```bash
cd fitness-fortune
npm install
```

6. **Start frontend:**
```bash
npm run dev
```

Frontend will run on http://localhost:5173

### Open the Application

Visit http://localhost:5173 in your browser.

---

## Production Build

### Frontend Build

From the `fitness-fortune` directory:

```bash
npm run build
npm run preview
```

This creates a `dist/` folder with optimized production files ready to deploy.

### Backend Build

From the `backend` directory:

```bash
npm run build
```

Creates `dist/` with compiled JavaScript ready for production.

To start production backend:

```bash
npm start
```

---

## Database Management

### SQLite Database Location

- **Local/Development:** `./fitness-fortune.db` (in project root)
- **Production:** Can be in the same directory or configured via environment variables

### Seeding Data

```bash
cd backend
npm run db:seed
```

- Creates all tables if they don't exist
- Clears existing data
- Loads 9 programs, 6 trainers, 3 memberships, 8 facilities, etc.

### Backup & Restore

**Backup:**
```bash
cp fitness-fortune.db fitness-fortune.backup.db
```

**Restore:**
```bash
cp fitness-fortune.backup.db fitness-fortune.db
```

### Migrating to PostgreSQL

For production scalability, migrate from SQLite to PostgreSQL:

1. Export SQLite data
2. Create PostgreSQL database
3. Modify backend database connection (update `src/db/init.ts`)
4. Update queries if needed

---

## Deployment Options

### Option 1: Vercel (Frontend) + Heroku/Railway (Backend)

#### Vercel Frontend Deployment

1. **Push code to GitHub:**
```bash
git add .
git commit -m "Deploy to Vercel"
git push origin main
```

2. **On vercel.com:**
   - Click "New Project"
   - Select your GitHub repo
   - Select root directory: `fitness-fortune`
   - Environment variables:
     - `VITE_API_URL=https://your-backend-url.com/api`
   - Deploy

#### Railway Backend Deployment

1. **On railway.app:**
   - Create new project from GitHub
   - Select repository
   - Select root directory: `backend`
   - Add environment variables:
     - `PORT=3001`
     - `NODE_ENV=production`
   - Deploy

2. **Get your backend URL** from Railway dashboard
3. **Update Vercel env var** `VITE_API_URL` with your Railway backend URL

### Option 2: Netlify (Frontend) + Fly.io (Backend)

#### Netlify Frontend

1. Connect GitHub repo to Netlify
2. Build settings:
   - Base directory: `fitness-fortune`
   - Build command: `npm run build`
   - Publish directory: `dist`
3. Set environment variables
4. Deploy

#### Fly.io Backend

1. Install Flyctl CLI
2. From `backend` directory:
```bash
flyctl launch
```
3. Configure when prompted
4. Deploy:
```bash
flyctl deploy
```

### Option 3: Docker Containerization (Any Host)

#### Create Dockerfile for Backend

```dockerfile
# backend/Dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 3001

CMD ["npm", "start"]
```

#### Create Dockerfile for Frontend

```dockerfile
# fitness-fortune/Dockerfile
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

#### Docker Compose

```yaml
# docker-compose.yml
version: '3.8'

services:
  backend:
    build:
      context: ./backend
    ports:
      - "3001:3001"
    environment:
      - PORT=3001
      - NODE_ENV=production
    volumes:
      - ./fitness-fortune.db:/app/fitness-fortune.db

  frontend:
    build:
      context: ./fitness-fortune
    ports:
      - "80:80"
    depends_on:
      - backend
    environment:
      - VITE_API_URL=http://localhost:3001/api
```

Deploy with:
```bash
docker-compose up -d
```

### Option 4: Traditional VPS (AWS EC2, DigitalOcean, Linode)

1. SSH into your VPS
2. Install Node.js 18+:
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

3. Clone your repo:
```bash
git clone https://github.com/Anonymou-creator/fitness-fortune.git
cd fitness-fortune
```

4. Install PM2 for process management:
```bash
sudo npm install -g pm2
```

5. Start both services:
```bash
# Backend
cd backend
npm install
npm run build
pm2 start dist/index.js --name "ff-backend"

# Frontend (in new terminal)
cd ../fitness-fortune
npm install
npm run build
# Serve with nginx
```

6. Set up Nginx reverse proxy for both

---

## Environment Configuration

### Frontend Environment Variables

Create `fitness-fortune/.env.local`:

```env
# Development
VITE_API_URL=http://localhost:3001/api

# Production
VITE_API_URL=https://your-backend-domain.com/api
```

### Backend Environment Variables

Create `backend/.env`:

```env
# Development
PORT=3001
NODE_ENV=development

# Production
PORT=3001
NODE_ENV=production
```

### Vercel Environment (Frontend)

In Vercel dashboard Settings → Environment Variables:

```
VITE_API_URL = https://your-backend.com/api
```

---

## Troubleshooting

### Frontend won't connect to backend

**Problem:** Frontend shows error, "Failed to fetch"

**Solutions:**
1. Verify backend is running: `curl http://localhost:3001/api/health`
2. Check `VITE_API_URL` is correct and backend is accessible
3. Ensure CORS is enabled (should be by default)
4. Check browser console for specific error

### Database errors

**Problem:** "Database is locked"

**Solutions:**
- Close any other processes using the database
- Delete `fitness-fortune.db` and reseed: `npm run db:seed`

**Problem:** "Cannot find module 'sqlite3'"

**Solutions:**
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`

### Port already in use

**Problem:** "Port 3001 is already in use"

**Solutions:**
- Kill the process: `lsof -i :3001` then `kill -9 <PID>`
- Or change PORT in `.env` file

### Build fails

**Problem:** npm run build returns error

**Solutions:**
- Clear node_modules: `rm -rf node_modules`
- Reinstall: `npm install`
- Clear npm cache: `npm cache clean --force`
- Rebuild: `npm run build`

### CORS errors in production

**Problem:** Frontend can't reach backend

**Solutions:**
- Update backend CORS settings if restricting origins
- Ensure `VITE_API_URL` in frontend matches actual backend URL
- Check firewall/security group rules allow traffic

---

## Performance Optimization

### Frontend
- Code splitting is automatic with Vite
- Images optimized with Tailwind CSS
- Consider caching API responses

### Backend
- SQLite fine for <10K concurrent users
- Add database indexes for frequently queried fields
- Implement caching (Redis) for high-traffic

### Scaling Path
1. **Phase 1:** SQLite + single Node.js process
2. **Phase 2:** PostgreSQL + multiple Node.js instances (PM2 cluster)
3. **Phase 3:** Load balancer + database replication + cache layer

---

## Monitoring & Logging

### Development
- Check browser console for frontend errors
- Check terminal for backend logs

### Production
- Use PM2 for process monitoring: `pm2 monit`
- Set up cloud logging (CloudWatch, Stackdriver, etc.)
- Monitor database file size and performance

---

## Security Checklist

- [ ] Change default passwords
- [ ] Enable HTTPS on backend
- [ ] Add rate limiting to API endpoints
- [ ] Validate all form inputs
- [ ] Use environment variables for secrets
- [ ] Set proper CORS headers
- [ ] Add authentication for admin endpoints
- [ ] Backup database regularly
- [ ] Monitor for security vulnerabilities: `npm audit`

---

## Support & Questions

For issues or questions:
1. Check this guide's Troubleshooting section
2. Check GitHub Issues
3. Review backend/README.md and fitness-fortune/README.md

---

**Last Updated:** August 2024
