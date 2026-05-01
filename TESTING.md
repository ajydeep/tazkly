# 🧪 Testing Guide

This guide provides step-by-step instructions for testing all features of Tazkly.

## 📋 Prerequisites

- Both backend and frontend running locally
- PostgreSQL database set up
- Browser developer tools open

## 🚀 Getting Started

### Start Backend
```bash
cd server
npm run dev
# Should see: "Server running on port 5000"
```

### Start Frontend
```bash
cd client
npm run dev
# Should open http://localhost:5173
```

## ✅ Feature Testing Checklist

### 1. Authentication Tests

#### Test 1.1: User Signup
1. Go to http://localhost:5173
2. Click "Sign Up"
3. Fill in form:
   - Name: "Test User"
   - Email: "test@example.com"
   - Password: "password123"
   - Confirm: "password123"
4. Click "Sign Up"

**Expected Result:**
- ✅ Redirected to /projects
- ✅ User logged in
- ✅ Token stored in localStorage
- ✅ Navbar shows user name

#### Test 1.2: User Login
1. Logout (if already logged in)
2. Click "Login"
3. Enter credentials:
   - Email: "test@example.com"
   - Password: "password123"
4. Click "Login"

**Expected Result:**
- ✅ Redirected to /projects
- ✅ User logged in
- ✅ Token stored in localStorage

#### Test 1.3: Invalid Credentials
1. Go to login page
2. Enter wrong password
3. Click "Login"

**Expected Result:**
- ✅ Error message: "Invalid email or password"
- ✅ Stays on login page

#### Test 1.4: Email Validation
1. Go to signup page
2. Enter invalid email: "notemail"
3. Try to submit

**Expected Result:**
- ✅ Browser validation prevents submit
- ✅ Email format error (browser-level)

#### Test 1.5: Password Confirmation
1. Go to signup page
2. Enter different passwords
3. Click "Sign Up"

**Expected Result:**
- ✅ Error: "Passwords do not match"
- ✅ No account created

### 2. Project Management Tests

#### Test 2.1: Create Project
1. Login with test account
2. Click "New Project"
3. Enter: "Test Project"
4. Click "Create"

**Expected Result:**
- ✅ Project appears in list
- ✅ Project shows 1 member (you)
- ✅ Project shows 0 tasks initially

#### Test 2.2: View Project List
1. After creating project
2. Check /projects page

**Expected Result:**
- ✅ All your projects listed
- ✅ Project card shows name
- ✅ Shows member count
- ✅ Shows task count

#### Test 2.3: Click Project
1. Click on a project card
2. Navigate to project detail

**Expected Result:**
- ✅ Redirected to /projects/:id
- ✅ Project name shown at top
- ✅ Members button visible
- ✅ Stats cards displayed
- ✅ Kanban board visible

### 3. Team Member Management Tests

#### Test 3.1: Add Member (Admin)
1. Go to project detail
2. Click "Members" button
3. Enter member email: "member@example.com"
4. Select role: "member"
5. Click "Add"

**Expected Result:**
- ✅ Member appears in list
- ✅ Role shows as "member"
- ✅ Member can see project (test separately)

#### Test 3.2: Add Member as Admin
1. Go to project detail
2. Click "Members" button
3. Enter different member email
4. Select role: "admin"
5. Click "Add"

**Expected Result:**
- ✅ Member appears with "admin" role badge
- ✅ Admin has full permissions

#### Test 3.3: Remove Member
1. Go to Members modal
2. Find a member (not yourself)
3. Click delete button
4. Confirm

**Expected Result:**
- ✅ Member removed from list
- ✅ Member no longer has access
- ✅ Their tasks are unassigned (or transferred)

#### Test 3.4: View Members
1. Click "Members" button
2. Check member list

**Expected Result:**
- ✅ All members displayed
- ✅ Name and email shown
- ✅ Role badge visible
- ✅ Delete button for admin users

### 4. Task Management Tests

#### Test 4.1: Create Task (Admin)
1. Go to project detail
2. Click "Add Task" button
3. Fill in:
   - Title: "Test Task"
   - Priority: "high"
4. Click "Create Task"

**Expected Result:**
- ✅ Task appears in "To Do" column
- ✅ Priority badge shows "high"
- ✅ Task card displays correctly

#### Test 4.2: Create Task as Member
1. Login as member account
2. Go to same project
3. Try to click "Add Task"

**Expected Result:**
- ✅ Add Task button not visible (hidden)
- ✅ Cannot create tasks

#### Test 4.3: Drag Task Status
1. Create a task in "To Do" column
2. Drag to "In Progress" column
3. Verify it moved
4. Drag to "Done" column

**Expected Result:**
- ✅ Task moves between columns
- ✅ Status updates on server
- ✅ Page refresh keeps new status

#### Test 4.4: Delete Task
1. Create a task
2. Click trash icon on task
3. Confirm deletion

**Expected Result:**
- ✅ Task removed from board
- ✅ Cannot find task anywhere

#### Test 4.5: Update Task (Member)
1. Login as member
2. Go to project
3. Drag assigned task to new status

**Expected Result:**
- ✅ Member can change status
- ✅ Member can update assigned tasks

#### Test 4.6: Update Task (Non-assigned Member)
1. Login as different member
2. Try to drag unassigned task

**Expected Result:**
- ✅ Cannot move other members' tasks (depending on implementation)
- Or: Members can move any task

### 5. Dashboard Tests

#### Test 5.1: View Dashboard Stats
1. Go to project detail
2. Scroll up to see stats cards

**Expected Result:**
- ✅ Total tasks count displayed
- ✅ Completed count shown
- ✅ In progress count shown
- ✅ Overdue count shown

#### Test 5.2: Stats Update on Task Change
1. Note total tasks count
2. Create a new task
3. Check stats again

**Expected Result:**
- ✅ Total tasks incremented
- ✅ Stats update in real-time

#### Test 5.3: Completion Rate
1. Create 4 tasks total
2. Mark 2 as done
3. Check dashboard

**Expected Result:**
- ✅ Completion rate shows 50%
- ✅ Completed count shows 2

### 6. Role-Based Access Tests

#### Test 6.1: Admin Permissions
1. Login as admin
2. Create project
3. Create task (button visible)
4. Delete task (trash button visible)
5. Add member (can add anyone)

**Expected Result:**
- ✅ All admin actions work
- ✅ All buttons visible

#### Test 6.2: Member Permissions
1. Login as member of project
2. Try to create task (button hidden)
3. Try to delete task (no trash button)
4. Can drag assigned tasks

**Expected Result:**
- ✅ Cannot create tasks
- ✅ Cannot delete tasks
- ✅ Can update assigned task status

#### Test 6.3: Non-Member Access
1. Get project ID from URL
2. Logout
3. Try to access /projects/:projectId manually

**Expected Result:**
- ✅ Redirected to login
- Or: Error message about access denied

### 7. UI/UX Tests

#### Test 7.1: Responsive Design
1. Open project page
2. Resize window to mobile (375px)
3. Check layout

**Expected Result:**
- ✅ Layout adapts to mobile
- ✅ Single column on mobile
- ✅ Buttons still clickable
- ✅ Text readable

#### Test 7.2: Navigation
1. Create project and task
2. Click project name → returns to projects list
3. Click project card → goes to detail
4. Click member button → opens modal
5. Close modal → returns to detail

**Expected Result:**
- ✅ All navigation works
- ✅ No broken links
- ✅ Back navigation works

#### Test 7.3: Error Messages
1. Try to create account with existing email
2. Try to create task without title
3. Try to add invalid member

**Expected Result:**
- ✅ Error message displayed
- ✅ User-friendly language
- ✅ Clear instructions

#### Test 7.4: Loading States
1. Create a task (network may be slow)
2. Watch for loading indicator

**Expected Result:**
- ✅ Loading spinner appears
- ✅ Button disabled during loading

### 8. Database Tests

#### Test 8.1: Data Persistence
1. Create project and task
2. Refresh page
3. Check if data persists

**Expected Result:**
- ✅ Data still there after refresh
- ✅ Stored in database

#### Test 8.2: Relationships
1. Create project
2. Add member
3. Create task assigned to member
4. Check database relationships

**Expected Result:**
- ✅ Task linked to project
- ✅ Task linked to assignee
- ✅ Member linked to project

### 9. API Tests

#### Test 9.1: API Health
```bash
curl http://localhost:5000/health
```

**Expected Result:**
```json
{ "message": "Server is running" }
```

#### Test 9.2: Signup API
```bash
curl -X POST http://localhost:5000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test",
    "email": "test@test.com",
    "password": "pass",
    "confirmPassword": "pass"
  }'
```

**Expected Result:**
- ✅ 201 status
- ✅ Token returned
- ✅ User data returned

#### Test 9.3: Protected Route
```bash
curl http://localhost:5000/projects
```

**Expected Result:**
- ✅ 401 error (no token)

```bash
curl -H "Authorization: Bearer <token>" \
  http://localhost:5000/projects
```

**Expected Result:**
- ✅ 200 status
- ✅ Projects list returned

## 🐛 Common Issues & Solutions

### Issue: "Cannot find module"
**Solution:**
```bash
cd server
npm install
cd ../client
npm install
```

### Issue: Database connection error
**Solution:**
- Verify PostgreSQL is running
- Check DATABASE_URL in .env
- Run `npx prisma db push` if schema changes

### Issue: CORS errors
**Solution:**
- Check CLIENT_URL in backend .env
- Ensure it matches frontend URL
- Clear browser cache

### Issue: Tasks not updating
**Solution:**
- Check browser console for errors
- Check backend logs
- Verify JWT token is valid

## 📊 Test Report Template

```
Test Date: _______________
Tester: _______________
Environment: Local / Production

Feature: _______________
Test Case: _______________
Status: PASS / FAIL

Expected Result:
_______________

Actual Result:
_______________

Notes:
_______________
```

## ✅ Final Verification

Before deployment, verify:

- [ ] All authentication features work
- [ ] All project operations work
- [ ] All task operations work
- [ ] All member management works
- [ ] Role-based access enforced
- [ ] Dashboard shows correct stats
- [ ] UI responsive on mobile
- [ ] No console errors
- [ ] No network errors
- [ ] Data persists correctly

---

**Happy Testing! 🎉**
