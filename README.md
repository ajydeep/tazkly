# Ethara AI - Project Management Web App

A full-stack project management application with role-based access control, task tracking, and team collaboration features. Built with React, Node.js, Express, Prisma, and PostgreSQL.

![Status](https://img.shields.io/badge/status-ready--to--deploy-green)
![License](https://img.shields.io/badge/license-MIT-blue)

## 🚀 Live Demo

**Coming Soon** - Deploy to Railway & Vercel
- Frontend: https://tazkly.vercel.app
- Backend API: https://tazkly-api.railway.app

## ✨ Key Features

✅ **Authentication**
- Secure signup/login with JWT tokens
- Password hashing with bcrypt
- Session management with localStorage

✅ **Project Management**
- Create and organize projects
- Add team members with different roles
- Real-time member list and management

✅ **Task Tracking**
- Create, assign, and delete tasks
- Set task priority (low, medium, high)
- Drag-and-drop task status updates
- Kanban board view (To Do, In Progress, Done)

✅ **Role-Based Access Control**
- **Admin**: Full access (create/delete tasks, manage members)
- **Member**: Limited access (view projects, update assigned tasks)
- Enforced at API and database level

✅ **Dashboard**
- Total tasks count
- Task completion percentage
- Tasks per status breakdown
- Overdue tasks tracking
- Tasks per team member

✅ **Modern UI**
- Responsive design with Tailwind CSS
- Smooth drag-and-drop interactions
- Real-time updates
- Error handling and notifications

## 📊 Tech Stack

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database ORM**: Prisma
- **Database**: PostgreSQL
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcrypt
- **CORS**: Enable cross-origin requests

### Frontend
- **Library**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Drag & Drop**: react-beautiful-dnd
- **Icons**: lucide-react

## 📁 Project Structure

```
tazkly/
├── server/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── authController.js       # Auth logic
│   │   │   ├── projectController.js    # Project CRUD
│   │   │   ├── taskController.js       # Task CRUD
│   │   │   └── dashboardController.js  # Dashboard stats
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── projectRoutes.js
│   │   │   ├── taskRoutes.js
│   │   │   └── dashboardRoutes.js
│   │   ├── middleware/
│   │   │   └── auth.js                 # JWT & role middleware
│   │   ├── utils/
│   │   │   └── auth.js                 # Password & JWT utilities
│   │   ├── db.js                       # Prisma client
│   │   └── index.js                    # Express server
│   ├── prisma/
│   │   └── schema.prisma               # Database schema
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.jsx               # Landing page
│   │   │   ├── Login.jsx              # Login form
│   │   │   ├── Signup.jsx             # Signup form
│   │   │   ├── Projects.jsx           # Projects list
│   │   │   └── ProjectDetail.jsx      # Project dashboard & tasks
│   │   ├── components/
│   │   │   ├── Navbar.jsx             # Navigation bar
│   │   │   └── ProtectedRoute.jsx     # Auth wrapper
│   │   ├── services/
│   │   │   └── api.js                 # API client
│   │   ├── store/
│   │   │   └── index.js               # Zustand stores
│   │   ├── styles/
│   │   │   └── globals.css            # Tailwind imports
│   │   ├── App.jsx                    # Main app with routes
│   │   └── main.jsx                   # React entry point
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
├── .gitignore
└── README.md
```

## 🛠️ Local Development Setup

### Prerequisites
- Node.js 18+ and npm/yarn
- PostgreSQL 13+ (or PostgreSQL service running)
- Git

### Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your database URL
# DATABASE_URL="postgresql://user:password@localhost:5432/tazkly"
nano .env

# Run Prisma migrations
npx prisma migrate dev --name init

# Start development server
npm run dev
# Server runs on http://localhost:5000
```

### Frontend Setup

```bash
# Navigate to client directory
cd client

# Install dependencies
npm install

# Create .env.local file
cp .env.example .env.local

# Start development server
npm run dev
# App runs on http://localhost:5173
```

### Testing the Application

1. Open http://localhost:5173
2. Click "Sign Up" to create a new account
3. Fill in the form and create an account
4. Create your first project
5. Add team members to project
6. Create tasks and organize them
7. Drag tasks between columns to update status

## 📚 API Documentation

### Base URL
```
http://localhost:5000
```

### Authentication Endpoints

#### Register User
```
POST /auth/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}

Response: {
  "message": "User created successfully",
  "user": { "id", "name", "email" },
  "token": "jwt_token_here"
}
```

#### Login User
```
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response: {
  "message": "Login successful",
  "user": { "id", "name", "email" },
  "token": "jwt_token_here"
}
```

### Project Endpoints

All project endpoints require `Authorization: Bearer <token>` header

#### Create Project
```
POST /projects
{
  "name": "My Project"
}
```

#### Get All User Projects
```
GET /projects
```

#### Get Project Details
```
GET /projects/:projectId
```

#### Add Member to Project (Admin only)
```
POST /projects/:projectId/members
{
  "email": "member@example.com",
  "role": "member" // or "admin"
}
```

#### Remove Member from Project (Admin only)
```
DELETE /projects/:projectId/members/:userId
```

### Task Endpoints

#### Create Task (Admin only)
```
POST /tasks
{
  "projectId": "project_id",
  "title": "Task title",
  "description": "Optional description",
  "priority": "high", // low, medium, high
  "assignedTo": "user_id" // optional
}
```

#### Get Project Tasks
```
GET /tasks?projectId=project_id
```

#### Update Task
```
PATCH /tasks/:taskId
{
  "title": "New title",
  "status": "in_progress", // todo, in_progress, done
  "priority": "high",
  "assignedTo": "user_id"
}
```

#### Delete Task (Admin only)
```
DELETE /tasks/:taskId
```

### Dashboard Endpoints

#### Get Dashboard Stats
```
GET /dashboard/:projectId

Response: {
  "stats": {
    "totalTasks": 10,
    "completedTasks": 3,
    "todoTasks": 5,
    "inProgressTasks": 2,
    "overdueTasks": 1,
    "completionRate": 30,
    "tasksPerUser": [...],
    "priorityDistribution": { "high": 2, "medium": 5, "low": 3 }
  }
}
```

## 🔐 Security Implementation

### Authentication Flow
1. User registers with hashed password (bcrypt)
2. JWT token generated on signup/login
3. Token stored in localStorage on frontend
4. Token sent in Authorization header for all protected requests
5. Backend verifies JWT on each request

### Authorization Flow
1. Request includes JWT token
2. Middleware extracts user ID from token
3. For project operations, checks user's role in that project
4. Admin operations require admin role
5. Member operations limited to assigned tasks

### Role Permissions

**Admin Role:**
- ✅ Create/update/delete any task
- ✅ Add/remove project members
- ✅ Change member roles
- ✅ Delete project (if implemented)

**Member Role:**
- ✅ View project and tasks
- ✅ Update status of assigned tasks
- ❌ Create/delete tasks
- ❌ Manage members

## 🚀 Deployment Guide

### Option 1: Deploy to Railway (Recommended)

#### Backend + Database Setup

1. Go to [Railway.app](https://railway.app)
2. Sign up or login
3. Create new project
4. Add PostgreSQL plugin
5. Add Node.js plugin
6. Connect to GitHub repository
7. Set environment variables:
   ```
   DATABASE_URL=<copied from PostgreSQL plugin>
   JWT_SECRET=<generate strong secret>
   NODE_ENV=production
   CLIENT_URL=<your Vercel frontend URL>
   PORT=5000
   ```
8. Deploy

#### Frontend Setup on Vercel

1. Go to [Vercel](https://vercel.com)
2. Import your GitHub repository
3. Select the `/client` directory as root
4. Set environment variable:
   ```
   VITE_API_URL=<your Railway backend URL>
   ```
5. Deploy

### Option 2: Deploy to Heroku (Alternative)

```bash
# Backend
cd server
heroku login
heroku create tazkly-api
heroku addons:create heroku-postgresql:hobby-dev
git push heroku main

# Frontend
cd client
npm run build
# Deploy dist folder to Netlify or Vercel
```

## 🧪 Testing the Deployment

After deployment:

1. Visit frontend URL
2. Create account and login
3. Create project and add members
4. Create tasks and organize them
5. Check if API calls succeed
6. Verify database operations

## 🐛 Troubleshooting

### Backend Issues

**Database connection error**
- Check DATABASE_URL format
- Ensure PostgreSQL is running
- Verify credentials

**PORT already in use**
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

**Prisma migration error**
```bash
npx prisma migrate reset
npx prisma migrate dev --name init
```

### Frontend Issues

**API calls returning 401**
- Clear localStorage: `localStorage.clear()`
- Login again to get new token

**CORS errors**
- Check CLIENT_URL in backend .env
- Ensure frontend URL matches allowed origin

**Vite not starting**
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## 📈 Future Enhancements

- [ ] Email notifications for task assignments
- [ ] Activity log/timeline
- [ ] Comments on tasks
- [ ] File attachments
- [ ] Task templates
- [ ] Calendar view
- [ ] Advanced filtering and search
- [ ] Dark mode
- [ ] Mobile app (React Native)

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

MIT License - feel free to use this project for learning and development

## 🙏 Acknowledgments

- [Express.js](https://expressjs.com) - Web framework
- [Prisma](https://www.prisma.io) - ORM
- [React](https://react.dev) - UI library
- [Tailwind CSS](https://tailwindcss.com) - Styling
- [Railway](https://railway.app) - Deployment platform
- [Vercel](https://vercel.com) - Frontend hosting

## 📧 Support

For support, email support@tazkly.com or open an issue on GitHub.

---

**Created with ❤️ for project management lovers**
