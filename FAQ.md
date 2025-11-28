# Frequently Asked Questions (FAQ)

Common questions and answers about the Employee Task Tracker.

## General Questions

### Q: What is this application?
**A:** Employee Task Tracker is a full-stack web application for managing employees and their tasks. It features authentication, role-based access control, and a responsive UI.

### Q: What technologies are used?
**A:** 
- **Frontend:** React 18, Vite, TailwindCSS, React Router
- **Backend:** Node.js, Express, Prisma ORM
- **Database:** PostgreSQL
- **Auth:** JWT (JSON Web Tokens)
- **DevOps:** Docker, Docker Compose

### Q: Is this production-ready?
**A:** Yes! The application includes proper error handling, validation, security features, and can be deployed with Docker. However, for production use, consider adding rate limiting, email verification, and monitoring.

---

## Setup Questions

### Q: Do I need to install PostgreSQL?
**A:** No, if you use Docker. The docker-compose.yml includes PostgreSQL. If you prefer local development without Docker, then yes, you'll need PostgreSQL installed.

### Q: What are the system requirements?
**A:** 
- **With Docker:** Docker Desktop (includes everything)
- **Without Docker:** Node.js 18+, npm, PostgreSQL 14+
- **OS:** Windows, macOS, or Linux
- **RAM:** 4GB minimum, 8GB recommended
- **Disk:** 2GB free space

### Q: How long does setup take?
**A:** 
- **With Docker:** 5-10 minutes (including download time)
- **Without Docker:** 15-20 minutes (including installations)

### Q: Can I use SQLite instead of PostgreSQL?
**A:** Yes, but you'll need to modify the Prisma schema. Change the datasource provider from "postgresql" to "sqlite" and update the DATABASE_URL. However, PostgreSQL is recommended for production.

---

## Usage Questions

### Q: What are the default login credentials?
**A:** After seeding the database:
- **Admin:** admin@company.com / admin123
- **User:** john@company.com / john123

### Q: What's the difference between admin and user roles?
**A:**
- **Admin:** Can create, read, update, and delete all employees and tasks
- **User:** Can view all data but only update their own assigned tasks

### Q: Can I change my password?
**A:** Currently, password changes must be done by an admin through the employee update endpoint. A self-service password change feature could be added.

### Q: How do I add more employees?
**A:** Login as an admin, go to the Employees page, and click "Add Employee". Fill in the form and submit.

### Q: Can I assign multiple employees to one task?
**A:** No, currently each task is assigned to one employee. This could be extended to support multiple assignees.

---

## Technical Questions

### Q: Where is the data stored?
**A:** All data is stored in a PostgreSQL database. With Docker, the data persists in a Docker volume named `postgres_data`.

### Q: How are passwords stored?
**A:** Passwords are hashed using bcrypt with 10 salt rounds before being stored in the database. Plain text passwords are never stored.

### Q: How does authentication work?
**A:** The app uses JWT (JSON Web Tokens). When you login, the server generates a token that's stored in localStorage. This token is sent with each API request in the Authorization header.

### Q: How long do JWT tokens last?
**A:** Tokens are valid for 7 days. After expiration, users must login again.

### Q: Is the API documented?
**A:** Yes! See `API_DOCUMENTATION.md` for complete API reference with examples.

### Q: Can I use this API with a mobile app?
**A:** Absolutely! The API is RESTful and can be consumed by any client (mobile app, desktop app, etc.).

---

## Troubleshooting Questions

### Q: "Port 3000 is already in use" error?
**A:** Another application is using port 3000. Either:
1. Stop the other application
2. Change the port in `backend/.env` (set `PORT=3001`)
3. Update `VITE_API_URL` in `frontend/.env` to match

### Q: "Cannot connect to database" error?
**A:** 
1. Ensure PostgreSQL is running (or Docker containers are up)
2. Check DATABASE_URL in `backend/.env` is correct
3. Verify database exists: `psql -U postgres -l`
4. Check firewall isn't blocking port 5432

### Q: Frontend shows "Network Error"?
**A:**
1. Ensure backend is running on port 3000
2. Check `VITE_API_URL` in `frontend/.env`
3. Clear browser cache and localStorage
4. Check browser console for specific errors

### Q: "Invalid token" error?
**A:**
1. Logout and login again
2. Clear localStorage (DevTools → Application → Local Storage)
3. Ensure JWT_SECRET is set in `backend/.env`

### Q: Docker containers won't start?
**A:**
1. Ensure Docker Desktop is running
2. Run `docker-compose down -v` to reset
3. Run `docker-compose up --build` to rebuild
4. Check Docker logs: `docker-compose logs`

### Q: Migrations fail?
**A:**
1. Ensure database is running
2. Check DATABASE_URL is correct
3. Try: `npx prisma migrate reset` (WARNING: deletes all data)
4. Then: `npm run migrate` and `npm run seed`

### Q: Seed data doesn't appear?
**A:**
1. Check if migrations ran successfully
2. Run seed manually: `npm run seed`
3. Check for errors in console
4. Verify database connection

---

## Development Questions

### Q: How do I add a new API endpoint?
**A:**
1. Create controller function in `backend/src/controllers/`
2. Add route in `backend/src/routes/`
3. Add validation schema if needed in `middleware/validation.js`
4. Test with Postman

### Q: How do I add a new page to the frontend?
**A:**
1. Create component in `frontend/src/pages/`
2. Add route in `frontend/src/App.jsx`
3. Add navigation link in `frontend/src/components/Layout.jsx`

### Q: How do I modify the database schema?
**A:**
1. Edit `backend/prisma/schema.prisma`
2. Run `npx prisma migrate dev --name your_migration_name`
3. Update seed data if needed
4. Regenerate Prisma Client: `npx prisma generate`

### Q: Can I use TypeScript?
**A:** Yes! You can convert the project to TypeScript:
1. Rename `.js` files to `.ts` or `.tsx`
2. Add TypeScript dependencies
3. Add `tsconfig.json`
4. Update build scripts

### Q: How do I add tests?
**A:** See `TESTING_GUIDE.md` for comprehensive testing instructions. You can add:
- Backend: Jest + Supertest
- Frontend: Jest + React Testing Library
- E2E: Cypress or Playwright

---

## Deployment Questions

### Q: How do I deploy this to production?
**A:** Several options:
1. **Docker:** Deploy docker-compose to any cloud provider
2. **Separate Services:** 
   - Backend: Heroku, Railway, Render
   - Frontend: Vercel, Netlify, Cloudflare Pages
   - Database: Supabase, Neon, AWS RDS
3. **Cloud Platforms:** AWS, Google Cloud, Azure

### Q: What environment variables do I need for production?
**A:**
- `DATABASE_URL` - Production database connection string
- `JWT_SECRET` - Strong random secret (use a password generator)
- `NODE_ENV=production`
- `VITE_API_URL` - Production API URL

### Q: How do I secure the application for production?
**A:**
1. Use HTTPS (SSL/TLS)
2. Change JWT_SECRET to a strong random value
3. Use strong database passwords
4. Enable rate limiting
5. Set secure cookie flags
6. Keep dependencies updated
7. Enable database backups
8. Set up monitoring and logging

### Q: Can I use a different database?
**A:** Yes, Prisma supports:
- PostgreSQL (recommended)
- MySQL
- SQLite (development only)
- MongoDB (with Prisma 4+)
- SQL Server

Just update the datasource in `prisma/schema.prisma`.

---

## Feature Questions

### Q: Can I add file uploads?
**A:** Yes! You'll need to:
1. Add multer middleware to backend
2. Configure file storage (local or cloud like S3)
3. Add file field to database schema
4. Update frontend with file input

### Q: Can I add email notifications?
**A:** Yes! You can integrate:
- Nodemailer (SMTP)
- SendGrid
- AWS SES
- Mailgun

Add email sending in task creation/update controllers.

### Q: Can I add real-time updates?
**A:** Yes! You can add WebSocket support:
1. Install socket.io
2. Set up WebSocket server
3. Emit events on data changes
4. Listen for events in frontend

### Q: Can I export data to CSV/PDF?
**A:** Yes! You can add:
- CSV: Use `json2csv` library
- PDF: Use `pdfkit` or `puppeteer`
- Excel: Use `exceljs`

Add export endpoints and download buttons in UI.

### Q: Can I add task comments?
**A:** Yes! You'll need to:
1. Create Comment model in Prisma schema
2. Add comment endpoints
3. Create comment UI components
4. Link comments to tasks

---

## Performance Questions

### Q: How many users can this handle?
**A:** With proper hosting:
- **Small:** 100-1000 concurrent users
- **Medium:** 1000-10000 with optimization
- **Large:** 10000+ with scaling (load balancer, caching, etc.)

### Q: How do I improve performance?
**A:**
1. Add database indexes (already included)
2. Implement caching (Redis)
3. Add pagination for large datasets
4. Use CDN for frontend assets
5. Optimize database queries
6. Add rate limiting
7. Use connection pooling

### Q: Should I add pagination?
**A:** Yes, if you expect:
- More than 100 employees
- More than 500 tasks
- Slow query performance

Add `?page=1&limit=20` query parameters.

---

## Customization Questions

### Q: Can I change the color scheme?
**A:** Yes! Edit `frontend/tailwind.config.js` to customize colors, or modify the color classes in components.

### Q: Can I add more task statuses?
**A:** Yes! 
1. Update TaskStatus enum in `backend/prisma/schema.prisma`
2. Run migration: `npx prisma migrate dev`
3. Update validation in `backend/src/middleware/validation.js`
4. Update frontend status options

### Q: Can I add task priorities?
**A:** Yes!
1. Add priority field to Task model
2. Create migration
3. Update API endpoints
4. Add priority UI in frontend

### Q: Can I add departments/teams?
**A:** Yes!
1. Create Department model
2. Add departmentId to Employee
3. Create department endpoints
4. Add department filtering

---

## Support Questions

### Q: Where can I get help?
**A:**
1. Check this FAQ
2. Read SETUP_GUIDE.md
3. Review API_DOCUMENTATION.md
4. Check TESTING_GUIDE.md
5. Review code comments

### Q: How do I report a bug?
**A:** Create a detailed bug report including:
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots
- Console errors
- Environment details

### Q: Can I contribute to this project?
**A:** Yes! This is an open project. You can:
- Fix bugs
- Add features
- Improve documentation
- Add tests
- Optimize performance

### Q: Is there a demo available?
**A:** Yes! Follow the DEMO_SCRIPT.md to see all features in action.

---

## Miscellaneous Questions

### Q: Why React instead of Vue or Angular?
**A:** React is widely used, has a large ecosystem, and is great for learning modern frontend development. The architecture is flexible enough to migrate to other frameworks if needed.

### Q: Why Prisma instead of Sequelize or TypeORM?
**A:** Prisma offers:
- Type-safe database access
- Excellent developer experience
- Built-in migrations
- Great documentation
- Modern approach

### Q: Why JWT instead of sessions?
**A:** JWT is:
- Stateless (no server-side session storage)
- Scalable (works across multiple servers)
- Mobile-friendly
- Standard approach for modern APIs

### Q: Can I use this for my company?
**A:** Yes! This is open source (MIT License). You can use it for personal or commercial purposes. Just ensure you:
- Change default credentials
- Use strong secrets
- Follow security best practices
- Keep dependencies updated

### Q: What's next for this project?
**A:** Potential enhancements:
- Email notifications
- File attachments
- Task comments
- Activity logs
- Advanced reporting
- Mobile app
- Real-time updates
- Calendar view

---

## Still Have Questions?

If your question isn't answered here:
1. Check the other documentation files
2. Review the code comments
3. Test with the Postman collection
4. Check browser console for errors
5. Review Docker logs

---

**Last Updated**: November 2024  
**Version**: 1.0.0
