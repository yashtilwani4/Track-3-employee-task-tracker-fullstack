# Employee Task Tracker - Setup Guide

Complete step-by-step guide to get the application running.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **PostgreSQL** (v14 or higher) - [Download](https://www.postgresql.org/download/)
  - OR **Docker** and **Docker Compose** - [Download](https://www.docker.com/products/docker-desktop/)

## Quick Start with Docker (Recommended)

This is the easiest way to get started. Docker will handle all dependencies.

### Step 1: Clone or Extract the Project

```bash
cd employee-task-tracker
```

### Step 2: Create Environment Files

**Backend:**
```bash
cd backend
copy .env.example .env
cd ..
```

**Frontend:**
```bash
cd frontend
copy .env.example .env
cd ..
```

The default values in `.env.example` are already configured for Docker.

### Step 3: Start Everything with Docker

```bash
docker-compose up --build
```

This command will:
- Start PostgreSQL database
- Start the backend API server
- Start the frontend development server

Wait for all services to start (you'll see logs from all three services).

### Step 4: Run Database Migrations and Seed Data

Open a **new terminal** and run:

```bash
docker-compose exec backend npm run migrate
docker-compose exec backend npm run seed
```

### Step 5: Access the Application

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:3000
- **Database:** localhost:5432

**Login with:**
- Email: `admin@company.com`
- Password: `admin123`

### Stopping the Application

```bash
docker-compose down
```

To remove all data and start fresh:
```bash
docker-compose down -v
```

---

## Local Development Setup (Without Docker)

If you prefer to run services locally without Docker:

### Step 1: Install PostgreSQL

1. Download and install PostgreSQL from https://www.postgresql.org/download/
2. During installation, remember your postgres user password
3. Create a new database:

```bash
# Open PostgreSQL command line (psql)
psql -U postgres

# Create database and user
CREATE DATABASE tasktracker;
CREATE USER taskuser WITH PASSWORD 'taskpass';
GRANT ALL PRIVILEGES ON DATABASE tasktracker TO taskuser;
\q
```

### Step 2: Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Create .env file
copy .env.example .env
```

**Edit `backend/.env`** with your database credentials:
```env
DATABASE_URL="postgresql://taskuser:taskpass@localhost:5432/tasktracker"
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
PORT=3000
NODE_ENV=development
```

**Run migrations and seed:**
```bash
npm run migrate
npm run seed
```

**Start the backend:**
```bash
npm run dev
```

Backend should now be running on http://localhost:3000

### Step 3: Setup Frontend

Open a **new terminal**:

```bash
cd frontend

# Install dependencies
npm install

# Create .env file
copy .env.example .env
```

**Edit `frontend/.env`:**
```env
VITE_API_URL=http://localhost:3000
```

**Start the frontend:**
```bash
npm run dev
```

Frontend should now be running on http://localhost:5173

### Step 4: Access the Application

Open your browser and go to http://localhost:5173

**Login with:**
- Email: `admin@company.com`
- Password: `admin123`

---

## Troubleshooting

### Port Already in Use

**Error:** `Port 3000 is already in use`

**Solution:**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Change port in backend/.env
PORT=3001
```

### Database Connection Failed

**Error:** `Can't reach database server`

**Solutions:**
1. Ensure PostgreSQL is running
2. Check DATABASE_URL in `.env` is correct
3. Verify database exists: `psql -U postgres -l`
4. Check firewall isn't blocking port 5432

### Prisma Migration Issues

**Error:** `Migration failed`

**Solution:**
```bash
cd backend

# Reset database (WARNING: deletes all data)
npx prisma migrate reset

# Or create a new migration
npx prisma migrate dev --name init
```

### Docker Issues

**Error:** `Cannot connect to Docker daemon`

**Solution:**
1. Ensure Docker Desktop is running
2. Restart Docker Desktop
3. Check Docker is running: `docker --version`

**Error:** `Port is already allocated`

**Solution:**
```bash
# Stop all containers
docker-compose down

# Remove all containers
docker-compose down -v

# Start again
docker-compose up --build
```

### Frontend Can't Connect to Backend

**Error:** `Network Error` or `CORS Error`

**Solutions:**
1. Ensure backend is running on port 3000
2. Check `VITE_API_URL` in `frontend/.env`
3. Clear browser cache
4. Check browser console for specific error

### JWT Token Issues

**Error:** `Invalid token` or `Token expired`

**Solution:**
1. Logout and login again
2. Clear localStorage: Open DevTools → Application → Local Storage → Clear
3. Ensure JWT_SECRET is set in backend/.env

---

## Useful Commands

### Backend Commands

```bash
cd backend

npm run dev          # Start development server
npm start            # Start production server
npm run migrate      # Run database migrations
npm run seed         # Seed database with sample data
npm run studio       # Open Prisma Studio (database GUI)
npx prisma generate  # Regenerate Prisma Client
```

### Frontend Commands

```bash
cd frontend

npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Docker Commands

```bash
docker-compose up              # Start all services
docker-compose up -d           # Start in background
docker-compose down            # Stop all services
docker-compose down -v         # Stop and remove volumes
docker-compose logs            # View all logs
docker-compose logs backend    # View backend logs
docker-compose exec backend sh # Access backend container
docker-compose ps              # List running containers
docker-compose restart         # Restart all services
```

---

## Testing the API

### Using cURL

**Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"admin@company.com\",\"password\":\"admin123\"}"
```

**Get Tasks:**
```bash
curl -X GET http://localhost:3000/api/tasks ^
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Using Postman

1. Import the collection: `backend/postman/Employee-Task-Tracker.postman_collection.json`
2. Set the `baseUrl` variable to `http://localhost:3000`
3. Run the "Login" request first to get a token
4. The token will be automatically saved and used in subsequent requests

---

## Production Deployment

### Environment Variables

**Backend (.env):**
```env
DATABASE_URL="postgresql://user:password@host:5432/database"
JWT_SECRET="use-a-strong-random-secret-here"
PORT=3000
NODE_ENV=production
```

**Frontend (.env):**
```env
VITE_API_URL=https://your-api-domain.com
```

### Build for Production

**Backend:**
```bash
cd backend
npm install --production
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
# Serve the 'dist' folder with a static file server
```

### Security Checklist

- [ ] Change JWT_SECRET to a strong random value
- [ ] Use strong database passwords
- [ ] Enable HTTPS/SSL
- [ ] Set secure cookie flags
- [ ] Implement rate limiting
- [ ] Enable CORS only for trusted domains
- [ ] Keep dependencies updated
- [ ] Use environment variables for all secrets
- [ ] Enable database backups
- [ ] Set up monitoring and logging

---

## Getting Help

If you encounter issues:

1. Check the logs for error messages
2. Verify all environment variables are set correctly
3. Ensure all services are running
4. Check the Troubleshooting section above
5. Review the README.md for additional information

---

## Next Steps

After successful setup:

1. Explore the dashboard and statistics
2. Create new employees and tasks
3. Test different user roles (admin vs user)
4. Try the filtering and search features
5. Test the mobile responsive design
6. Review the API with Postman
7. Check out the code structure and architecture

Enjoy using the Employee Task Tracker! 🚀
