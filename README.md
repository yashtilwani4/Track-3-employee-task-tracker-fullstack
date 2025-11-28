# Employee Task Tracker - Full Stack Application

A modern full-stack employee task management system with React frontend, Node.js/Express backend, and PostgreSQL database.

## 🚀 Tech Stack

### Frontend
- React 18 + Vite
- TailwindCSS for styling
- React Router for navigation
- Axios for API calls
- React Hot Toast for notifications

### Backend
- Node.js + Express
- Prisma ORM
- PostgreSQL database
- JWT authentication
- Joi validation
- Morgan logging
- CORS enabled

### DevOps
- Docker + Docker Compose
- Environment-based configuration

## 📋 Features

- ✅ View all employees and their tasks
- ✅ Add, update, and delete tasks
- ✅ Filter tasks by status (Pending, In Progress, Completed)
- ✅ Filter tasks by employee
- ✅ Dashboard with aggregate statistics
- ✅ JWT authentication with role-based access
- ✅ Responsive mobile-friendly UI
- ✅ Real-time form validation
- ✅ Toast notifications for user feedback

## 🏗️ Project Structure

```
employee-task-tracker/
├── backend/
│   ├── src/
│   │   ├── controllers/    # Request handlers
│   │   ├── middleware/     # Auth, validation, error handling
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   ├── utils/          # Helper functions
│   │   └── server.js       # Entry point
│   ├── prisma/
│   │   ├── schema.prisma   # Database schema
│   │   ├── seed.js         # Sample data
│   │   └── migrations/     # DB migrations
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API service layer
│   │   ├── context/        # Auth context
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
├── docker-compose.yml
└── README.md
```

## 🚦 Quick Start

### Prerequisites
- Node.js 18+ and npm
- PostgreSQL 14+ (or use Docker)
- Docker & Docker Compose (optional)

### Option 1: Docker (Recommended)

1. **Clone and setup**
```bash
cd employee-task-tracker
```

2. **Create environment files**
```bash
# Backend
cp backend/.env.example backend/.env

# Frontend
cp frontend/.env.example frontend/.env
```

3. **Start with Docker Compose**
```bash
docker-compose up --build
```

4. **Run migrations and seed data** (in another terminal)
```bash
docker-compose exec backend npm run migrate
docker-compose exec backend npm run seed
```

5. **Access the application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000
- PostgreSQL: localhost:5432

### Option 2: Local Development

#### Backend Setup

1. **Navigate to backend**
```bash
cd backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment**
```bash
cp .env.example .env
# Edit .env with your PostgreSQL credentials
```

4. **Run migrations**
```bash
npm run migrate
```

5. **Seed database**
```bash
npm run seed
```

6. **Start backend**
```bash
npm run dev
```

Backend runs on http://localhost:3000

#### Frontend Setup

1. **Navigate to frontend** (new terminal)
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment**
```bash
cp .env.example .env
# Ensure VITE_API_URL points to backend (http://localhost:3000)
```

4. **Start frontend**
```bash
npm run dev
```

Frontend runs on http://localhost:5173

## 🔐 Authentication

### Default Users (after seeding)

| Email | Password | Role |
|-------|----------|------|
| admin@company.com | admin123 | admin |
| john@company.com | john123 | user |
| jane@company.com | jane123 | user |

### Roles & Permissions

- **Admin**: Full access - create, read, update, delete all tasks and employees
- **User**: Limited access - view all tasks, update only their assigned tasks

## 📡 API Endpoints

### Authentication
```
POST   /api/auth/login          # Login and get JWT token
POST   /api/auth/register       # Register new user (admin only)
```

### Employees
```
GET    /api/employees           # Get all employees
GET    /api/employees/:id       # Get employee by ID
POST   /api/employees           # Create employee (admin only)
PUT    /api/employees/:id       # Update employee (admin only)
DELETE /api/employees/:id       # Delete employee (admin only)
```

### Tasks
```
GET    /api/tasks               # Get all tasks (supports filters)
GET    /api/tasks/:id           # Get task by ID
POST   /api/tasks               # Create task (admin only)
PUT    /api/tasks/:id           # Update task
DELETE /api/tasks/:id           # Delete task (admin only)
```

**Query Parameters for GET /api/tasks:**
- `status` - Filter by status (Pending, InProgress, Completed)
- `employeeId` - Filter by employee ID
- `search` - Search in title and description

**Example:**
```bash
GET /api/tasks?status=Completed&employeeId=2
```

### Dashboard
```
GET    /api/dashboard           # Get aggregate statistics
```

**Response:**
```json
{
  "totalTasks": 15,
  "pendingTasks": 5,
  "inProgressTasks": 6,
  "completedTasks": 4,
  "completionPercentage": 26.67,
  "totalEmployees": 5,
  "tasksByStatus": {
    "Pending": 5,
    "InProgress": 6,
    "Completed": 4
  }
}
```

## 🧪 API Testing

### Using cURL

**Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@company.com","password":"admin123"}'
```

**Get all tasks:**
```bash
curl -X GET http://localhost:3000/api/tasks \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**Create task:**
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "New Task",
    "description": "Task description",
    "status": "Pending",
    "employeeId": 1
  }'
```

**Update task:**
```bash
curl -X PUT http://localhost:3000/api/tasks/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{"status": "Completed"}'
```

**Delete task:**
```bash
curl -X DELETE http://localhost:3000/api/tasks/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Postman Collection

Import the Postman collection from: `backend/postman/Employee-Task-Tracker.postman_collection.json`

The collection includes all endpoints with example requests and environment variables.

## 🌍 Environment Variables

### Backend (.env)
```env
DATABASE_URL="postgresql://user:password@localhost:5432/tasktracker"
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
PORT=3000
NODE_ENV=development
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:3000
```

## 📜 Available Scripts

### Backend
```bash
npm run dev          # Start development server with nodemon
npm start            # Start production server
npm run migrate      # Run Prisma migrations
npm run seed         # Seed database with sample data
npm run studio       # Open Prisma Studio (DB GUI)
```

### Frontend
```bash
npm run dev          # Start Vite dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## 🎬 Demo Script (30-90 seconds)

**For Screen Recording:**

1. **Login** (5s)
   - Open app at localhost:5173
   - Login as admin@company.com / admin123

2. **Dashboard Overview** (10s)
   - Show dashboard with statistics
   - Point out total tasks, completion percentage

3. **View Employees & Tasks** (15s)
   - Navigate to Employees page
   - Show employee cards with task counts
   - Expand an employee to see their tasks

4. **Filter Tasks** (10s)
   - Go to Tasks page
   - Filter by status (Completed)
   - Filter by employee

5. **Create New Task** (15s)
   - Click "Add Task" button
   - Fill form (title, description, assign to employee)
   - Submit and show toast notification

6. **Update Task Status** (10s)
   - Click on a task
   - Change status from Pending to In Progress
   - Show updated dashboard statistics

7. **Delete Task** (10s)
   - Delete a task
   - Confirm deletion
   - Show updated list

8. **Mobile Responsive** (10s)
   - Resize browser to mobile view
   - Show responsive sidebar and layout

## 🐛 Troubleshooting

### Database Connection Issues
```bash
# Check PostgreSQL is running
docker-compose ps

# View logs
docker-compose logs db

# Reset database
docker-compose down -v
docker-compose up -d db
npm run migrate
npm run seed
```

### Port Already in Use
```bash
# Change ports in docker-compose.yml or .env files
# Backend: PORT=3001
# Frontend: Update vite.config.js server.port
```

### CORS Issues
- Ensure backend CORS is configured for frontend URL
- Check VITE_API_URL in frontend .env matches backend URL

## 🔒 Security Notes

- Change JWT_SECRET in production
- Use strong passwords
- Enable HTTPS in production
- Set secure cookie flags
- Implement rate limiting for production
- Validate all user inputs
- Use environment variables for sensitive data

## 📈 Future Enhancements

- [ ] Task comments and attachments
- [ ] Email notifications
- [ ] Task priority levels
- [ ] Due dates and reminders
- [ ] Activity logs and audit trail
- [ ] Export tasks to CSV/PDF
- [ ] Real-time updates with WebSockets
- [ ] Advanced search and filtering
- [ ] Task templates
- [ ] Team/department grouping

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes.

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ using React, Node.js, and PostgreSQL
