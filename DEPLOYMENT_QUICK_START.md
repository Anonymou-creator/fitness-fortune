# 🚀 Quick Deployment Guide

## Option 1: Deploy to Vercel (Frontend) + Railway (Backend) - RECOMMENDED

This is the **easiest and fastest** way to deploy. Both platforms are free and have GitHub integration.

### Step 1: Deploy Backend to Railway (3 minutes)

1. **Go to railway.app**
   - https://railway.app

2. **Sign up with GitHub** (if not already logged in)

3. **Create new project**
   - Click "Create New Project"
   - Select "Deploy from GitHub repo"
   - Select your repository: `Anonymou-creator/fitness-fortune`
   - Select "backend" as the root directory

4. **Configure**
   - Environment: `NODE_ENV=production`, `PORT=3001`
   - Click Deploy
   - Wait 2-3 minutes for deployment
   - Copy the public URL (it will look like: `https://fitness-fortune-production-xxxx.railway.app`)

5. **Save Backend URL**
   - You'll need this for the frontend deployment
   - Example: `https://fitness-fortune-production-xxxx.railway.app`

---

### Step 2: Deploy Frontend to Vercel (2 minutes)

1. **Go to vercel.com**
   - https://vercel.com

2. **Sign up with GitHub** (if not already logged in)

3. **Import Project**
   - Click "Import Project"
   - Select your GitHub repo: `Anonymou-creator/fitness-fortune`
   - Root directory: `fitness-fortune`

4. **Configure Environment Variable**
   - Environment Variables:
     - Name: `VITE_API_URL`
     - Value: `https://your-railway-backend-url/api` (from Step 1)
   - Click Deploy
   - Wait 1-2 minutes
   - Copy the URL (it will look like: `https://fitness-fortune.vercel.app`)

---

## Option 2: Deploy to Netlify (Frontend) + Fly.io (Backend)

### Netlify Frontend

1. Go to https://netlify.com
2. Connect GitHub repository
3. Build settings:
   - Base directory: `fitness-fortune`
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Environment Variables:
   - `VITE_API_URL=https://your-fly-backend.fly.dev/api`
5. Deploy

### Fly.io Backend

1. Install Flyctl: https://fly.io/docs/getting-started/installing-flyctl/
2. Run from `backend` directory:
   ```bash
   flyctl launch
   flyctl deploy
   ```

---

## After Deployment ✅

You should have:
- **Frontend URL:** `https://your-domain.vercel.app` (or Netlify)
- **Backend URL:** `https://your-domain.railway.app` (or Fly.io)

Visit your frontend URL in the browser and you'll see:
- Full gym website
- Real data from your backend database
- Working forms (trial signup, contact form)
- Complete functionality

---

## Troubleshooting

### Backend not connecting
- Check `VITE_API_URL` environment variable is set correctly
- Verify backend is running: `https://your-backend-url/api/health`
- Check browser console for CORS errors

### 502 Bad Gateway
- Wait a few more minutes for backend to fully deploy
- Check Railway/Fly.io logs for errors

### Build failed
- Check the deployment logs in Vercel/Railway
- Ensure `npm run build` works locally first

---

## Cost

| Service | Cost |
|---------|------|
| Vercel (Frontend) | Free (hobby tier) |
| Railway (Backend) | Free ($5 credit/month) |
| Netlify (Frontend) | Free |
| Fly.io (Backend) | Free (shared-cpu-1x, 3GB) |

**Total Cost: FREE** for small-to-medium traffic 🎉

---

## Next Steps

1. Verify your live application works
2. Test all pages and forms
3. Share the URL with others: `https://your-domain.vercel.app`
4. For production: add custom domain, enable HTTPS (automatic), set up monitoring

---

## Local Testing (Before Deployment)

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend  
cd fitness-fortune
npm run dev
```

Visit http://localhost:5173 to test locally first.

---

**Deployment time: ~5 minutes total**  
**No credit card required**  
**Auto-scaling included**
