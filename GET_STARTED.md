# 🚀 Get Started with Employee Task Tracker

Welcome! This guide will help you get the application running in minutes.

## 📋 What You'll Need

- **Docker Desktop** (easiest option) OR
- **Node.js 18+** and **PostgreSQL 14+** (manual setup)

## ⚡ Quick Start (5 Minutes)

### Option 1: Using Docker (Recommended)

1. **Ensure Docker Desktop is running**
   - Look for the Docker whale icon in your system tray
   - If not installed, download from https://www.docker.com/

2. **Open terminal in project folder**
   ```bash
   cd employee-task-tracker
   ```

3. **Run the start script**
   
   **Windows:**
   ```bash
   start.bat
   ```
   
   **Mac/Linux:**
   ```bash
   chmod +x start.sh
   ./start.sh
   ```

4. **Open your browser**
   - Go to: http://localhost:5173
   - Login with: `admin@company.com` / `admin123`

That's it! 🎉

---

### Option 2: Manual Setup (15 Minutes)

If you prefer not to use Docker:

#### Step 1: Setup Backend

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create environment file
copy .env.example .env
# (Mac/Linux: cp .env.example .env)

# Edit .env with your PostgreSQL credentials
# DATABASE_URL="postgresql://user:password@localhost:5432/tasktracker"

# Run migrations
npm run migrate

# Seed sample data
npm run seed

# Start backend server
npm run dev
```

Backend will run on http://localhost:3000

#### Step 2: Setup Frontend (New Terminal)

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Create environment file
copy .env.example .env
# (Mac/Linux: cp .env.example .env)

# Start frontend server
npm run dev
```

Frontend will run on http://localhost:5173

#### Step 3: Login

- Open http://localhost:5173
- Login with: `admin@company.com` / `admin123`

---

## 🎯 What's Included

After setup, you'll have:

- ✅ **5 Sample Employees** with different roles
- ✅ **15 Sample Tasks** across various statuses
- ✅ **2 User Accounts** (admin and regular user)
- ✅ **Full CRUD Operations** for employees and tasks
- ✅ **Dashboard** with real-time statistics
- ✅ **Filtering & Search** capabilities
- ✅ **Responsive Design** (works on mobile!)

---

## 👥 Default Accounts

| Email | Password | Role | Access Level |
|-------|----------|------|--------------|
| admin@company.com | admin123 | Admin | Full access - create, edit, delete everything |
| john@company.com | john123 | User | Limited - view all, edit own tasks only |

---

## 🎮 Try These Features

### As Admin (admin@company.com)

1. **View Dashboard**
   - See total tasks, completion rate, and statistics
   - Visual charts showing task distribution

2. **Manage Employees**
   - Go to "Employees" page
   - Click "Add Employee" to create new team member
   - Expand employee cards to see their tasks
   - Delete employees (tasks will be deleted too)

3. **Manage Tasks**
   - Go to "Tasks" page
   - Click "Add Task" to create new task
   - Assign tasks to employees
   - Update task status
   - Delete tasks
   - Use filters to find specific tasks

### As User (john@company.com)

1. **View Your Tasks**
   - See all tasks in the system
   - Filter to see only your tasks

2. **Update Task Status**
   - Change status of your assigned tasks
   - Cannot edit other users' tasks

3. **Limited Access**
   - Cannot create or delete tasks
   - Cannot manage employees

---

## 📱 Mobile Experience

The app is fully responsive! Try:

1. Resize your browser window
2. Open on your phone/tablet
3. Use the hamburger menu (☰) on mobile
4. All features work on small screens

---

## 🔍 Explore the Code

### Backend Structure
```
backend/
├── src/
│   ├── controllers/    # Business logic
│   ├── routes/         # API endpoints
│   ├── middleware/     # Auth, validation
│   └── server.js       # Entry point
├── prisma/
│   ├── schema.prisma   # Database schema
│   └── seed.js         # Sample data
```

### Frontend Structure
```
frontend/
├── src/
│   ├── pages/          # Dashboard, Employees, Tasks
│   ├── components/     # Reusable UI components
│   ├── context/        # Auth state management
│   └── services/       # API calls
```

---

## 🧪 Test the API

### Using Postman

1. Import collection: `backend/postman/Employee-Task-Tracker.postman_collection.json`
2. Run "Login" request first
3. Token will be saved automatically
4. Try other requests

### Using cURL

```bash
# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"admin@company.com\",\"password\":\"admin123\"}"

# Get tasks (replace TOKEN with your JWT)
curl -X GET http://localhost:3000/api/tasks \
  -H "Authorization: Bearer TOKEN"
```

---

## 📚 Documentation

We've created comprehensive documentation:

- **README.md** - Main overview and features
- **SETUP_GUIDE.md** - Detailed setup instructions
- **API_DOCUMENTATION.md** - Complete API reference
- **DEMO_SCRIPT.md** - Feature walkthrough for demos
- **TESTING_GUIDE.md** - How to test the application
- **DEPLOYMENT_GUIDE.md** - Deploy to production
- **FAQ.md** - Common questions and answers
- **FEATURES_CHECKLIST.md** - All implemented features

---

## 🛠️ Common Commands

### Backend
```bash
npm run dev          # Start development server
npm run migrate      # Run database migrations
npm run seed         # Seed sample data
npm run studio       # Open database GUI
```

### Frontend
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
```

### Docker
```bash
docker-compose up -d              # Start all services
docker-compose down               # Stop all services
docker-compose logs -f            # View logs
docker-compose exec backend sh   # Access backend container
```

---

## ❓ Troubleshooting

### Port Already in Use?
- Stop other applications using ports 3000, 5173, or 5432
- Or change ports in `.env` files

### Can't Connect to Database?
- Ensure PostgreSQL is running
- Check DATABASE_URL in `backend/.env`
- With Docker: run `docker-compose down -v` then `docker-compose up -d`

### Frontend Shows Network Error?
- Ensure backend is running on port 3000
- Check VITE_API_URL in `frontend/.env`
- Clear browser cache and localStorage

### Need More Help?
- Check **FAQ.md** for common issues
- Review **SETUP_GUIDE.md** for detailed instructions
- Check browser console for errors
- Review Docker logs: `docker-compose logs`

---

## 🎓 Learning Path

If you're new to full-stack development, explore in this order:

1. **Start Simple**
   - Login and explore the UI
   - Create a task, update its status
   - Try filtering and search

2. **Understand the Flow**
   - Open browser DevTools (F12)
   - Watch Network tab when you interact
   - See API requests and responses

3. **Explore the Code**
   - Start with `frontend/src/App.jsx`
   - Look at `backend/src/server.js`
   - Check `backend/prisma/schema.prisma`

4. **Make Changes**
   - Change a color in TailwindCSS
   - Add a new field to a form
   - Create a new API endpoint

5. **Test Your Changes**
   - Use Postman for API testing
   - Check browser console for errors
   - Test on mobile view

---

## 🚀 Next Steps

Once you're comfortable:

1. **Customize**
   - Change colors and styling
   - Add new features
   - Modify the database schema

2. **Deploy**
   - Follow **DEPLOYMENT_GUIDE.md**
   - Deploy to Vercel, Railway, or Docker

3. **Extend**
   - Add email notifications
   - Implement file uploads
   - Add task comments
   - Create reports

4. **Learn More**
   - React documentation
   - Express.js guides
   - Prisma tutorials
   - PostgreSQL optimization

---

## 💡 Tips for Success

1. **Read Error Messages** - They usually tell you what's wrong
2. **Check Logs** - Backend console and browser console
3. **Use DevTools** - Network tab, Console, Elements
4. **Test Incrementally** - Make small changes and test
5. **Read Documentation** - We've documented everything!
6. **Experiment** - It's a learning project, break things!

---

## 🎉 You're Ready!

You now have a complete, working full-stack application with:

- ✅ Modern tech stack (React, Node.js, PostgreSQL)
- ✅ Authentication and authorization
- ✅ RESTful API
- ✅ Responsive UI
- ✅ Docker support
- ✅ Comprehensive documentation

**Start exploring and have fun building! 🚀**

---

## 📞 Quick Reference

| What | Where |
|------|-------|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:3000 |
| Database | localhost:5432 |
| Admin Login | admin@company.com / admin123 |
| User Login | john@company.com / john123 |
| API Docs | API_DOCUMENTATION.md |
| Help | FAQ.md |

---

**Happy Coding! 💻✨**
