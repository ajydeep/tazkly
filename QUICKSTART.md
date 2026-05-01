# ⚡ Quick Start Guide

Get Tazkly running locally in 5 minutes!

## 🚀 Quick Start

### 1️⃣ Clone and Setup

```bash
cd /Users/ajaydeep/Desktop/tazkly

# Install all dependencies
npm install

# Or install separately:
cd server && npm install
cd ../client && npm install
cd ..
```

### 2️⃣ Configure Database

**Option A: Use Local PostgreSQL**

```bash
# Install PostgreSQL (macOS)
brew install postgresql

# Start PostgreSQL
brew services start postgresql

# Create database
createdb tazkly

# Update server/.env
DATABASE_URL="postgresql://postgres:@localhost:5432/tazkly"
```

**Option B: Use Railway PostgreSQL**

1. Go to https://railway.app
2. Create new project with PostgreSQL
3. Copy the PostgreSQL connection string
4. Set as DATABASE_URL in server/.env

### 3️⃣ Setup Backend

```bash
cd server

# Copy environment file
cp .env.example .env

# Run database migrations
npx prisma migrate dev --name init

# Start server
npm run dev

# Server runs on http://localhost:5000
```

### 4️⃣ Setup Frontend

```bash
cd ../client

# Copy environment file
cp .env.example .env.local

# Start development server
npm run dev

# App opens on http://localhost:5173
```

### 5️⃣ Test the App

1. **Create Account**
   - Click "Sign Up"
   - Enter name, email, password
   - Click "Sign Up"

2. **Create Project**
   - Click "New Project"
   - Enter project name
   - Press Enter or click Create

3. **Add Team Member**
   - Click "Members"
   - Enter team member's email
   - Select role (Admin/Member)
   - Click "Add"

4. **Create Task** (Admin only)
   - Click "Add Task"
   - Enter task title
   - Select priority
   - Click "Create Task"

5. **Manage Tasks**
   - Drag tasks between columns (To Do → In Progress → Done)
   - Delete tasks (Admin only)
   - Update task status

## 📱 Default Test Account

Create your own account during signup. No default accounts provided for security.

## 🛠️ Available Commands

### Backend
```bash
cd server
npm run dev          # Start development server with auto-reload
npm start           # Start production server
npm run prisma:migrate  # Run migrations
npm run prisma:generate # Generate Prisma client
npm run prisma:studio  # Open Prisma Studio
```

### Frontend
```bash
cd client
npm run dev         # Start development server
npm run build       # Build for production
npm run preview     # Preview production build
```

### Root
```bash
npm run dev         # Start both backend and frontend (requires concurrently)
npm run install-all # Install dependencies for both
```

## 📂 File Structure Quick Reference

```
tazkly/
├── server/              # Node.js + Express + Prisma
│   ├── src/
│   │   ├── index.js    # Express app
│   │   ├── db.js       # Prisma client
│   │   ├── controllers/# API logic
│   │   ├── routes/     # API endpoints
│   │   ├── middleware/ # Auth & validation
│   │   └── utils/      # Helpers
│   └── prisma/schema.prisma  # Database schema
│
├── client/              # React + Vite + Tailwind
│   ├── src/
│   │   ├── pages/      # Page components
│   │   ├── components/ # Reusable components
│   │   ├── services/   # API client
│   │   ├── store/      # State management
│   │   └── styles/     # CSS
│   ├── index.html      # HTML entry
│   └── vite.config.js  # Vite config
│
└── README.md           # Full documentation
```

## 🔐 Environment Variables

### Backend (.env)
```
DATABASE_URL=postgresql://user:pass@localhost:5432/tazkly
JWT_SECRET=your-secret-key
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

### Frontend (.env.local)
```
VITE_API_URL=http://localhost:5000
```

## ✨ Key Features to Try

- ✅ Create projects and invite team members
- ✅ Create tasks with different priorities
- ✅ Drag tasks between status columns
- ✅ View dashboard stats
- ✅ Manage project members
- ✅ Update task status as member

## 🐛 Troubleshooting

**Port 5000 already in use?**
```bash
lsof -ti:5000 | xargs kill -9
```

**Port 5173 already in use?**
```bash
lsof -ti:5173 | xargs kill -9
```

**Database connection error?**
- Verify PostgreSQL is running
- Check DATABASE_URL format
- Ensure database exists

**API calls failing?**
- Check backend is running on port 5000
- Verify VITE_API_URL in frontend
- Check browser console for errors

**Node modules issues?**
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📚 Learn More

- [README.md](./README.md) - Full documentation
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Deployment guide
- [Backend Code](./server/src) - API implementation
- [Frontend Code](./client/src) - React components

## 🚀 Next Steps

1. Customize the UI (colors, fonts, layout)
2. Add more features (comments, notifications, etc.)
3. Deploy to Railway + Vercel (see DEPLOYMENT.md)
4. Set up CI/CD pipeline
5. Add tests and monitoring

## 💡 Pro Tips

- Use Prisma Studio to visualize database: `npm run prisma:studio`
- Check network requests in browser DevTools
- Read API responses in console logs
- Use Chrome DevTools for debugging
- Test all role-based features (Admin vs Member)

---

**Now you're ready to go! Happy coding! 🎉**
