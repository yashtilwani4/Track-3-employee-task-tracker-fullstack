# Quick Start Guide

Get the Employee Task Tracker running in 5 minutes!

## Prerequisites

- **Docker Desktop** installed and running
- That's it! Docker handles everything else.

## Steps

### Windows

1. **Double-click** `start.bat`
   - This will automatically start all services, run migrations, and seed data

2. **Open your browser** to http://localhost:5173

3. **Login** with:
   - Email: `admin@company.com`
   - Password: `admin123`

### Mac/Linux

```bash
# Make the script executable
chmod +x start.sh

# Run it
./start.sh
```

Or manually:

```bash
# Start services
docker-compose up -d

# Wait 10 seconds for services to start
sleep 10

# Run migrations and seed
docker-compose exec backend npm run migrate
docker-compose exec backend npm run seed

# Open browser
open http://localhost:5173
```

## Manual Setup (Without Docker)

If you prefer not to use Docker:

1. **Install PostgreSQL** and create a database named `tasktracker`

2. **Setup Backend:**
```bash
cd backend
npm install
copy .env.example .env
# Edit .env with your database credentials
npm run migrate
npm run seed
npm run dev
```

3. **Setup Frontend** (new terminal):
```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

4. **Open** http://localhost:5173

## What's Included

After setup, you'll have:
- ✅ 5 sample employees
- ✅ 15 sample tasks
- ✅ Admin and user accounts
- ✅ Full CRUD functionality
- ✅ Dashboard with statistics

## Default Accounts

| Email | Password | Role |
|-------|----------|------|
| admin@company.com | admin123 | Admin (full access) |
| john@company.com | john123 | User (limited access) |

## Stopping the Application

```bash
docker-compose down
```

## Troubleshooting

**Port already in use?**
- Stop other services using ports 3000, 5173, or 5432
- Or edit `docker-compose.yml` to use different ports

**Docker not running?**
- Start Docker Desktop
- Wait for it to fully start (whale icon in system tray)

**Database connection failed?**
- Run `docker-compose down -v` to reset
- Then run `docker-compose up -d` again

## Next Steps

- Explore the dashboard
- Create new tasks
- Try different user roles
- Check out the API with Postman
- Read the full documentation in README.md

## Need Help?

- Check `SETUP_GUIDE.md` for detailed instructions
- Review `API_DOCUMENTATION.md` for API details
- See `DEMO_SCRIPT.md` for feature walkthrough

Enjoy! 🚀
