# Tazkly - Team Task Manager

Full-stack task management app for teams.

## What it does
- Signup/Login with JWT auth
- Create projects and manage team members
- Role-based access (`admin` / `member`)
- Create, assign, and track tasks (`todo`, `in_progress`, `done`)
- Dashboard stats (total tasks, status split, overdue, tasks per user)
- Invite by email: if user is not registered yet, invite is saved and auto-applied when they sign up

## Tech stack
- Frontend: React, Vite, Tailwind, Zustand
- Backend: Node.js, Express, Prisma
- Database: PostgreSQL

## Local setup
### 1) Install
```bash
npm install
cd server && npm install && cd ..
cd client && npm install && cd ..
```

### 2) Environment variables
Create `server/.env`:
```env
DATABASE_URL=your_postgres_url
JWT_SECRET=your_secret
PORT=5000
CLIENT_URL=http://localhost:5173
```

Create `client/.env`:
```env
VITE_API_URL=http://localhost:5000
```

### 3) Database sync
```bash
cd server
npx prisma db push
npx prisma generate
cd ..
```

### 4) Run
```bash
npm run dev
```

Frontend: `http://localhost:5173`  
Backend: `http://localhost:5000`

## Railway deployment (required)
### Backend (Railway)
1. Create Railway project
2. Add PostgreSQL service
3. Deploy `server` directory
4. Set env vars:
   - `DATABASE_URL` (from Railway Postgres)
   - `JWT_SECRET`
   - `PORT=5000`
   - `NODE_ENV=production`
   - `CLIENT_URL` (frontend URL)
5. Run Prisma sync on deploy/start (`npx prisma db push`) if needed

### Frontend (Railway or Vercel)
Deploy `client` and set:
```env
VITE_API_URL=https://your-backend-url
```

## Submission checklist
- Live URL
- GitHub repo URL
- This README (setup + deployment steps)
